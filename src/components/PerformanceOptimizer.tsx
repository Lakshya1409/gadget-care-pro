import { useEffect } from "react";

// Performance API type definitions
interface PerformanceEventTiming extends PerformanceEntry {
    processingStart: number;
    startTime: number;
}

interface LayoutShift extends PerformanceEntry {
    hadRecentInput: boolean;
    value: number;
}

/**
 * Performance Optimizer Component
 * 
 * This component implements various performance optimizations:
 * - Preload critical resources
 * - Lazy load non-critical images
 * - Optimize Core Web Vitals
 * - Implement resource hints
 */
export const PerformanceOptimizer = () => {
    useEffect(() => {
        // Preload critical resources
        preloadCriticalResources();

        // Optimize images
        optimizeImages();

        // Add performance monitoring
        addPerformanceMonitoring();

        // Implement resource hints
        addResourceHints();
    }, []);

    return null; // This component doesn't render anything
};

const preloadCriticalResources = () => {
    // Preload critical fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap';
    fontLink.as = 'style';
    document.head.appendChild(fontLink);

    // Preload critical images
    const criticalImages = [
        '/og-image.jpg',
        '/favicon.png',
        '/assets/hero-bg.jpg'
    ];

    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = src;
        link.as = 'image';
        document.head.appendChild(link);
    });
};

const optimizeImages = () => {
    // Lazy load non-critical images
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target as HTMLImageElement;
                img.src = img.dataset.src || '';
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Add loading="lazy" to non-critical images
    const nonCriticalImages = document.querySelectorAll('img:not([data-src])');
    nonCriticalImages.forEach(img => {
        if (!img.classList.contains('critical')) {
            (img as HTMLImageElement).loading = 'lazy';
        }
    });
};

const addPerformanceMonitoring = () => {
    // Monitor Core Web Vitals
    if ('PerformanceObserver' in window) {
        try {
            // LCP (Largest Contentful Paint)
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                console.log('LCP:', lastEntry.startTime);
            });
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

            // FID (First Input Delay)
            const fidObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    const firstInputEntry = entry as PerformanceEventTiming;
                    if (firstInputEntry.processingStart) {
                        console.log('FID:', firstInputEntry.processingStart - firstInputEntry.startTime);
                    }
                });
            });
            fidObserver.observe({ entryTypes: ['first-input'] });

            // CLS (Cumulative Layout Shift)
            const clsObserver = new PerformanceObserver((list) => {
                let clsValue = 0;
                const entries = list.getEntries();
                entries.forEach(entry => {
                    const layoutShiftEntry = entry as LayoutShift;
                    if (!layoutShiftEntry.hadRecentInput) {
                        clsValue += layoutShiftEntry.value;
                    }
                });
                console.log('CLS:', clsValue);
            });
            clsObserver.observe({ entryTypes: ['layout-shift'] });
        } catch (e) {
            console.warn('Performance monitoring not supported:', e);
        }
    }

    // Monitor page load time
    window.addEventListener('load', () => {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        if (navigation) {
            const loadTime = navigation.loadEventEnd - navigation.loadEventStart;
            const domContentLoaded = navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart;

            console.log('Page Load Time:', loadTime);
            console.log('DOM Content Loaded:', domContentLoaded);
        }
    });
};

const addResourceHints = () => {
    // DNS prefetch for external domains
    const externalDomains = [
        'https://www.google-analytics.com',
        'https://www.googletagmanager.com',
        'https://fonts.googleapis.com',
        'https://fonts.gstatic.com'
    ];

    externalDomains.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = domain;
        document.head.appendChild(link);
    });

    // Preconnect to critical domains
    const criticalDomains = [
        'https://fonts.googleapis.com',
        'https://fonts.gstatic.com'
    ];

    criticalDomains.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = domain;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
    });
};

export default PerformanceOptimizer;
