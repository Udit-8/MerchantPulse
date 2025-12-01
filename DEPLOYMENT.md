# MerchantPulse - Deployment Guide

## 🚀 Vercel Deployment (Recommended)

MerchantPulse is optimized for deployment on Vercel with zero configuration.

### Quick Deploy

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial MerchantPulse deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and configure the build

3. **Custom Domain (Optional)**
   - Go to your project settings in Vercel
   - Add your custom domain
   - Configure DNS records as instructed

### Manual Deployment Steps

If you prefer manual deployment:

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Environment Configuration

Currently, MerchantPulse uses mock data and doesn't require environment variables. For production with real APIs:

1. Create `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=https://your-api-endpoint.com
   PINELABS_API_KEY=your-api-key
   ```

2. Add environment variables in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add your production environment variables

## 🏗️ Build Configuration

The project includes optimized build configuration:

- **Framework**: Next.js 14 with App Router
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Node Version**: 18.x or higher
- **Region**: Mumbai (bom1) for optimal performance in India

## 📊 Performance Optimizations

- **Static Generation**: Pages are statically generated where possible
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting for optimal loading
- **Bundle Analysis**: Run `npm run build` to see bundle analysis

## 🔒 Security Headers

The deployment includes security headers:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block

## 🌐 CDN and Caching

Vercel automatically provides:
- Global CDN distribution
- Automatic HTTPS
- Edge caching for static assets
- Smart caching for API routes

## 📱 Mobile Optimization

- Responsive design works on all devices
- Progressive Web App (PWA) ready
- Optimized for mobile performance

## 🔧 Troubleshooting

### Common Issues

1. **Build Fails**
   - Check Node.js version (18.x required)
   - Run `npm install` to ensure all dependencies are installed
   - Check for TypeScript errors: `npm run build`

2. **Charts Not Displaying**
   - Ensure all pages using Recharts have `'use client'` directive
   - Check browser console for JavaScript errors

3. **Styling Issues**
   - Verify Tailwind CSS is properly configured
   - Check for conflicting CSS classes

### Performance Monitoring

Monitor your deployment:
- Vercel Analytics (built-in)
- Core Web Vitals tracking
- Real User Monitoring (RUM)

## 🚀 Production Checklist

Before going live:

- [ ] Test all features in production environment
- [ ] Verify responsive design on mobile devices
- [ ] Check loading performance
- [ ] Test with real data (when available)
- [ ] Set up monitoring and alerts
- [ ] Configure custom domain
- [ ] Set up SSL certificate (automatic with Vercel)
- [ ] Review security headers
- [ ] Test error handling

## 📈 Scaling Considerations

For high-traffic scenarios:
- Consider upgrading to Vercel Pro for better performance
- Implement proper caching strategies
- Optimize database queries (when using real APIs)
- Consider implementing rate limiting
- Set up proper monitoring and alerting

---

**Need Help?** 
- Check the [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
- Visit [Vercel Documentation](https://vercel.com/docs)
- Review the project README.md for development setup
