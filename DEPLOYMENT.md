# Deployment Guide

This guide covers deploying the Smart Home IoT Platform to production environments.

## Prerequisites

- Production MongoDB instance (MongoDB Atlas recommended)
- Hosting service (Heroku, AWS, Google Cloud, Vercel, etc.)
- Domain name (optional but recommended)

## Environment Setup

### Production Environment Variables

Create `.env` file in `backend/` with:

```env
# Production MongoDB Connection
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-home-prod

# Server Port
PORT=5000

# Environment
NODE_ENV=production

# CORS Settings (if needed)
CORS_ORIGIN=https://yourdomain.com
```

## Deployment Options

### Option 1: Deploy to Heroku

#### Backend Deployment

1. **Install Heroku CLI**:
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create Heroku app**:
   ```bash
   cd backend
   heroku create your-smart-home-api
   ```

3. **Set environment variables**:
   ```bash
   heroku config:set MONGO_URI=mongodb+srv://...
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**:
   ```bash
   git push heroku main
   ```

5. **Check logs**:
   ```bash
   heroku logs --tail
   ```

#### Frontend Deployment (using Vercel)

1. **Build the frontend**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Vercel**:
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Update API endpoint** in frontend to point to your Heroku backend

### Option 2: Deploy to AWS

#### Using AWS Elastic Beanstalk

1. **Install AWS CLI**:
   ```bash
   pip install awsebcli
   ```

2. **Initialize Elastic Beanstalk**:
   ```bash
   eb init -p node.js-20 smart-home-api
   ```

3. **Create environment**:
   ```bash
   eb create production
   ```

4. **Deploy**:
   ```bash
   eb deploy
   ```

5. **Set environment variables**:
   ```bash
   eb setenv MONGO_URI=mongodb+srv://...
   ```

### Option 3: Deploy to Docker

#### Create Dockerfile for Backend

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 5000

CMD ["node", "src/server.js"]
```

#### Build and Run

```bash
docker build -t smart-home-api .
docker run -e MONGO_URI=mongodb+srv://... -p 5000:5000 smart-home-api
```

## Database Migration

### MongoDB Atlas Setup

1. **Create cluster** at mongodb.com
2. **Add IP whitelist** for your server
3. **Create database user** with strong password
4. **Get connection string** and add to `.env`

### Data Backup

```bash
# Backup
mongodump --uri "mongodb+srv://..." --out ./backup

# Restore
mongorestore --uri "mongodb+srv://..." ./backup
```

## Security Checklist

- [ ] Use HTTPS/SSL certificates
- [ ] Set strong MongoDB password
- [ ] Use environment variables for secrets
- [ ] Enable CORS only for your domain
- [ ] Set rate limiting on API endpoints
- [ ] Use authentication tokens (if adding auth)
- [ ] Regular security updates for dependencies
- [ ] Monitor server logs for errors
- [ ] Set up automated backups

## Performance Optimization

### Frontend
```bash
# Build optimized bundle
cd frontend
npm run build
```

### Backend
- Use connection pooling
- Enable caching headers
- Compress responses
- Index MongoDB collections

## Monitoring

### Recommended Tools

- **Sentry** - Error tracking
- **New Relic** - Performance monitoring
- **DataDog** - Infrastructure monitoring
- **PagerDuty** - Alert management

### Basic Health Check

```bash
curl https://your-api.com/api/devices
```

## SSL/TLS Certificate

### Using Let's Encrypt

```bash
# For Heroku
heroku certs:auto:enable

# For AWS
# Use AWS Certificate Manager (ACM)

# For custom servers
# Use certbot
sudo certbot certonly --standalone -d yourdomain.com
```

## Post-Deployment

1. **Test all features** in production
2. **Monitor logs** for errors
3. **Check performance** metrics
4. **Set up alerts** for critical errors
5. **Regular database backups**
6. **Keep dependencies updated**

## Rollback Procedure

### Heroku
```bash
heroku releases
heroku rollback v5
```

### AWS
```bash
eb status
eb swap smart-home-api.elasticbeanstalk.com
```

## Troubleshooting

### API Connection Issues
```bash
# Check MongoDB connection
mongo "mongodb+srv://..."

# Check backend logs
heroku logs --tail
eb logs
```

### High Latency
- Check database indexes
- Enable caching
- Optimize queries
- Check server resources

### Memory Leaks
- Monitor process memory
- Profile Node.js application
- Check for unclosed connections

## Scaling

### Horizontal Scaling
- Add load balancer
- Deploy multiple backend instances
- Use database replication

### Vertical Scaling
- Increase server resources
- Upgrade MongoDB plan
- Add caching layer (Redis)

---

For more help, see [README.md](README.md) and [CONTRIBUTING.md](CONTRIBUTING.md)
