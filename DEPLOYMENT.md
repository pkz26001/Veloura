# 🚀 Veloura Deployment Guide

Complete deployment guide for Veloura eCommerce platform across different hosting providers.

## Table of Contents

1. [Vercel](#vercel-deployment)
2. [AWS](#aws-deployment)
3. [DigitalOcean](#digitalocean-deployment)
4. [Self-Hosted VPS](#self-hosted-vps)
5. [Docker Deployment](#docker-deployment)

---

## Vercel Deployment

### Recommended for Production

Vercel is the official Next.js hosting platform with zero-config deployments.

### Steps

1. **Push code to GitHub**
```bash
git remote add origin https://github.com/yourusername/veloura.git
git push -u origin main
```

2. **Connect to Vercel**
- Visit https://vercel.com/new
- Select your GitHub repository
- Click "Import"

3. **Configure Environment Variables**
- Add all variables from `.env.local`:
```
DATABASE_URL
DIRECT_URL
REDIS_URL
NEXTAUTH_URL
NEXTAUTH_SECRET
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
STRIPE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_WEBHOOK_SECRET
PAYPAL_CLIENT_ID
PAYPAL_CLIENT_SECRET
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
OPENAI_API_KEY
EMAIL_USER
EMAIL_PASSWORD
```

4. **Configure Database**
- Use Vercel Postgres (recommended):
  - Click "Storage" → "Create Database"
  - Select "Postgres"
  - Copy connection string to `DATABASE_URL`
  
- Or use external PostgreSQL:
  - Neon, Supabase, or AWS RDS
  - Copy connection URL

5. **Setup Stripe Webhook**
- Go to Stripe Dashboard
- Settings → Webhooks
- Add endpoint: `https://yourdomain.vercel.app/api/webhooks/stripe`
- Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`
- Copy signing secret to `STRIPE_WEBHOOK_SECRET`

6. **Deploy**
```bash
# Manual trigger
vercel --prod

# Automatic on push
# Already configured
```

7. **Run Migrations**
```bash
# After first deployment
vercel env pull  # Get .env.local
npm run db:migrate
npm run db:seed
```

### Scaling

- **Automatic Scaling**: Vercel handles this
- **CDN**: Global edge network included
- **Serverless Functions**: Free tier included
- **Database Connections**: Monitor in dashboard

### Monitoring

- Vercel Analytics dashboard
- Real-time logs
- Performance metrics
- Error tracking

---

## AWS Deployment

### EC2 + RDS Setup

#### Step 1: Launch EC2 Instance

```bash
# Create security group
aws ec2 create-security-group \
  --group-name veloura-sg \
  --description "Veloura security group"

# Add inbound rules
aws ec2 authorize-security-group-ingress \
  --group-name veloura-sg \
  --protocol tcp --port 80 --cidr 0.0.0.0/0

aws ec2 authorize-security-group-ingress \
  --group-name veloura-sg \
  --protocol tcp --port 443 --cidr 0.0.0.0/0

aws ec2 authorize-security-group-ingress \
  --group-name veloura-sg \
  --protocol tcp --port 3000 --cidr 0.0.0.0/0

aws ec2 authorize-security-group-ingress \
  --group-name veloura-sg \
  --protocol tcp --port 22 --cidr YOUR_IP/32

# Launch instance
aws ec2 run-instances \
  --image-id ami-0c55b159cbfafe1f0 \
  --instance-type t3.medium \
  --key-name your-key \
  --security-groups veloura-sg \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=Veloura}]'
```

#### Step 2: Configure Instance

```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-instance-ip

# Update system
sudo apt update
sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Git
sudo apt install -y git

# Install PostgreSQL client
sudo apt install -y postgresql-client

# Install Nginx
sudo apt install -y nginx

# Install Certbot (SSL)
sudo apt install -y certbot python3-certbot-nginx
```

#### Step 3: Create RDS Database

```bash
aws rds create-db-instance \
  --db-instance-identifier veloura-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password YourSecurePassword123! \
  --allocated-storage 20 \
  --publicly-accessible \
  --port 5432
```

#### Step 4: Clone and Setup Application

```bash
# Clone repository
cd /home/ubuntu
git clone https://github.com/yourusername/veloura.git
cd veloura

# Install dependencies
npm install

# Create .env.production
cat > .env.production << EOF
DATABASE_URL="postgresql://admin:password@veloura-db-endpoint:5432/veloura"
DIRECT_URL="postgresql://admin:password@veloura-db-endpoint:5432/veloura"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="$(openssl rand -base64 32)"
# Add other variables...
EOF

# Build application
npm run build

# Run migrations
npm run db:migrate
npm run db:seed
```

#### Step 5: Setup PM2

```bash
# Install PM2
sudo npm install -g pm2

# Create ecosystem file
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [
    {
      name: 'veloura',
      script: 'npm',
      args: 'start',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      instances: 'max',
      exec_mode: 'cluster',
      merge_logs: true,
      autorestart: true,
      max_memory_restart: '1G',
    },
  ],
};
EOF

# Start application
pm2 start ecosystem.config.js

# Setup startup
pm2 startup
pm2 save
```

#### Step 6: Configure Nginx

```bash
# Create nginx config
sudo cat > /etc/nginx/sites-available/veloura << EOF
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/veloura /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Restart nginx
sudo systemctl restart nginx
```

#### Step 7: Setup SSL

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

#### Step 8: Setup Auto-updates

```bash
# Create update script
cat > /home/ubuntu/update.sh << EOF
#!/bin/bash
cd /home/ubuntu/veloura
git pull origin main
npm install
npm run build
npm run db:migrate
pm2 restart veloura
EOF

chmod +x /home/ubuntu/update.sh

# Add to crontab
crontab -e
# Add line: 0 2 * * * /home/ubuntu/update.sh
```

---

## DigitalOcean Deployment

### App Platform (Easiest)

1. **Connect Repository**
   - Go to DigitalOcean App Platform
   - Select GitHub repository
   - Click "Next"

2. **Configure App**
   - Build command: `npm run build`
   - Run command: `npm start`
   - HTTP port: `3000`

3. **Add Components**
   - PostgreSQL Database
   - Redis Cache

4. **Set Environment Variables**
   - Add all variables from `.env.local`

5. **Deploy**
   - Click "Create Resources"

### Droplet + Docker Method

```bash
# Create Droplet (Ubuntu 22.04)
doctl compute droplet create veloura \
  --region nyc3 \
  --image ubuntu-22-04-x64 \
  --size s-2vcpu-2gb

# SSH and setup
ssh root@your-droplet-ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Clone and run
git clone https://github.com/yourusername/veloura.git
cd veloura
docker-compose up -d
```

---

## Self-Hosted VPS

### Ubuntu Server Setup

```bash
# 1. Initial setup
ssh root@your-vps-ip
apt update && apt upgrade -y

# 2. Create non-root user
adduser veloura
usermod -aG sudo veloura
su - veloura

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# 5. Create database
sudo -u postgres createdb veloura
sudo -u postgres psql -c "CREATE USER veloura WITH PASSWORD 'secure_password';"
sudo -u postgres psql -c "ALTER ROLE veloura WITH CREATEDB;"
sudo -u postgres psql -c "ALTER DATABASE veloura OWNER TO veloura;"

# 6. Install Nginx
sudo apt install -y nginx

# 7. Configure firewall
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable

# 8. Clone application
git clone https://github.com/yourusername/veloura.git
cd veloura
npm install
npm run build

# 9. Setup environment
cp .env.example .env.production
nano .env.production  # Edit with your settings

# 10. Run migrations
npm run db:migrate
npm run db:seed

# 11. Start application
npm start  # Or use PM2 for production
```

---

## Docker Deployment

### Local Docker

```bash
# Build image
docker build -t veloura:latest .

# Run with Docker Compose
docker-compose up -d

# Check logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Push to Docker Hub

```bash
# Login
docker login

# Tag image
docker tag veloura:latest yourusername/veloura:latest

# Push
docker push yourusername/veloura:latest

# Pull on server
docker pull yourusername/veloura:latest
docker run -p 3000:3000 yourusername/veloura:latest
```

---

## Monitoring & Maintenance

### Health Checks

```bash
# Check application
curl http://yourdomain.com/api/health

# Database
pg_isready -h host -U user

# Redis
redis-cli ping
```

### Logs

- **Vercel**: Dashboard → Deployments → Logs
- **AWS**: CloudWatch Logs
- **DigitalOcean**: App Platform → Logs
- **PM2**: `pm2 logs veloura`

### Backup

```bash
# PostgreSQL backup
pg_dump veloura > backup.sql

# Restore
psql veloura < backup.sql

# S3 backup
aws s3 cp backup.sql s3://your-bucket/
```

### Updates

```bash
# Pull latest
git pull origin main

# Install dependencies
npm install

# Build
npm run build

# Migrate
npm run db:migrate

# Restart
pm2 restart veloura
```

---

## Troubleshooting

### Build Fails

```bash
# Clear cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules

# Reinstall
npm install
npm run build
```

### Database Connection Error

- Verify connection string
- Check firewall rules
- Ensure database is running
- Verify credentials

### Environment Variables Not Loading

- Verify `.env` file exists
- Check file permissions
- Rebuild application
- Restart process

### SSL Certificate Issues

```bash
# Renew certificate
sudo certbot renew --force-renewal

# Check expiration
sudo certbot certificates
```

---

## Cost Estimates

| Provider | Size | CPU | RAM | Storage | Monthly |
|----------|------|-----|-----|---------|---------|
| Vercel | Hobby | Shared | Shared | 500MB | Free |
| Vercel | Pro | Shared | Shared | Unlimited | $20 |
| AWS EC2 | t3.micro | 1 | 1GB | 20GB | $9 |
| AWS EC2 | t3.small | 2 | 2GB | 20GB | $23 |
| DigitalOcean | Droplet | 1 | 1GB | 25GB | $6 |
| DigitalOcean | Droplet | 2 | 2GB | 50GB | $12 |

---

## Next Steps

1. Choose your hosting provider
2. Follow the deployment steps
3. Configure environment variables
4. Run database migrations
5. Test application
6. Setup monitoring
7. Configure backups
8. Setup CI/CD pipeline

For issues, refer to provider documentation or contact support.
