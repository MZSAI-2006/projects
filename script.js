// ============================================
// JavaScript للموقع التعليمي عن البطالة
// ============================================

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
});

function initMobileMenu() {
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');
    const toggle = document.querySelector('.menu-toggle');

    if (!toggle || !navLinks) return;

    // Toggle menu on button click
    toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        toggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            navLinks.classList.remove('active');
            toggle.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!navContainer.contains(e.target)) {
            navLinks.classList.remove('active');
            toggle.classList.remove('active');
        }
    });
}

window.addEventListener('resize', () => {
    // Other resize logic if needed
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Charts Functions (Without Libraries)
// ============================================

function drawChart(canvasId, type, data, labels, colors) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = 300;

    if (type === 'bar') {
        drawBarChart(ctx, data, labels, colors);
    } else if (type === 'line') {
        drawLineChart(ctx, data, labels, colors);
    } else if (type === 'pie') {
        drawPieChart(ctx, data, labels, colors);
    }
}

function drawBarChart(ctx, data, labels, colors) {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    const padding = 40;
    const barWidth = (width - padding * 2) / labels.length;
    const maxValue = Math.max(...data);
    const scale = (height - padding * 2) / maxValue;

    ctx.font = '12px Arial';
    ctx.fillStyle = '#333';
    ctx.textAlign = 'center';

    // Draw Y-axis
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = height - padding - (i * (height - padding * 2) / 5);
        ctx.beginPath();
        ctx.moveTo(padding - 5, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();

        ctx.fillStyle = '#666';
        ctx.textAlign = 'right';
        ctx.fillText((i * maxValue / 5).toFixed(1), padding - 15, y + 5);
    }

    // Draw bars
    for (let i = 0; i < data.length; i++) {
        const barHeight = data[i] * scale;
        const x = padding + i * barWidth + barWidth / 4;
        const y = height - padding - barHeight;

        ctx.fillStyle = colors[i] || '#1f7a3d';
        ctx.fillRect(x, y, barWidth / 2, barHeight);

        // Draw label
        ctx.fillStyle = '#333';
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], x + barWidth / 4, height - padding + 20);

        // Draw value on bar
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px Arial';
        ctx.fillText(data[i], x + barWidth / 4, y + barHeight / 2 + 5);
    }
}

function drawLineChart(ctx, data, labels, colors) {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    const padding = 40;
    const pointDistance = (width - padding * 2) / (labels.length - 1);
    const maxValue = Math.max(...data);
    const scale = (height - padding * 2) / maxValue;

    // Draw grid
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = height - padding - (i * (height - padding * 2) / 5);
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }

    // Draw line
    ctx.strokeStyle = colors[0] || '#1f7a3d';
    ctx.lineWidth = 3;
    ctx.beginPath();

    for (let i = 0; i < data.length; i++) {
        const x = padding + i * pointDistance;
        const y = height - padding - (data[i] * scale);

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();

    // Draw points and labels
    ctx.fillStyle = colors[0] || '#1f7a3d';
    for (let i = 0; i < data.length; i++) {
        const x = padding + i * pointDistance;
        const y = height - padding - (data[i] * scale);

        // Draw point
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();

        // Draw value
        ctx.fillStyle = '#333';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(data[i], x, y - 15);

        // Draw label
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.fillText(labels[i], x, height - padding + 20);
    }
}

function drawPieChart(ctx, data, labels, colors) {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    const centerX = width / 2.5;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;

    const total = data.reduce((sum, val) => sum + val, 0);
    let currentAngle = -Math.PI / 2;

    // Draw slices
    for (let i = 0; i < data.length; i++) {
        const sliceAngle = (data[i] / total) * 2 * Math.PI;

        ctx.fillStyle = colors[i] || '#1f7a3d';
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();

        // Draw label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
        const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(data[i] + '%', labelX, labelY);

        currentAngle += sliceAngle;
    }

    // Draw legend
    let legendY = 20;
    ctx.textAlign = 'right';
    for (let i = 0; i < labels.length; i++) {
        ctx.fillStyle = colors[i] || '#1f7a3d';
        ctx.fillRect(width - 180, legendY, 15, 15);

        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.fillText(labels[i] + ' (' + data[i] + '%)', width - 25, legendY + 12);
        legendY += 25;
    }
}

// ============================================
// Initialize Charts
// ============================================

window.addEventListener('load', function () {
    // Chart 1: Regional unemployment rates
    drawChart('chart1', 'bar',
        [3.1, 5.4, 7.2, 4.8, 6.5],
        ['السعودية', 'العالم', 'أوروبا', 'آسيا', 'أفريقيا'],
        ['#1f7a3d', '#003366', '#ff6b35', '#3498db', '#e74c3c']
    );

    // Chart 2: Saudi unemployment trend (last 5 years)
    drawChart('chart2', 'line',
        [5.6, 4.5, 3.8, 3.5, 3.1],
        ['2022', '2023', '2024', '2025', '2026'],
        ['#1f7a3d']
    );

    // Chart 3: Technology impact on jobs
    drawChart('chart3', 'pie',
        [35, 25, 20, 15, 5],
        ['عالي جداً', 'عالي', 'متوسط', 'منخفض', 'لا يوجد'],
        ['#e74c3c', '#ff6b35', '#f39c12', '#2ecc71', '#95a5a6']
    );

    // Chart 4: Main causes of unemployment
    drawChart('chart4', 'bar',
        [30, 25, 20, 15, 10],
        ['اقتصادية', 'تعليمية', 'تقنية', 'هيكلية', 'أخرى'],
        ['#e74c3c', '#3498db', '#f39c12', '#9b59b6', '#95a5a6']
    );
});

// ============================================
// Intersection Observer for animations
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .cause-card, .effect-card, .solution-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// Responsive Canvas Resizing
// ============================================

window.addEventListener('resize', function () {
    if (document.getElementById('chart1')) {
        drawChart('chart1', 'bar',
            [3.1, 5.4, 7.2, 4.8, 6.5],
            ['السعودية', 'العالم', 'أوروبا', 'آسيا', 'أفريقيا'],
            ['#1f7a3d', '#003366', '#ff6b35', '#3498db', '#e74c3c']
        );

        drawChart('chart2', 'line',
            [5.6, 4.5, 3.8, 3.5, 3.1],
            ['2022', '2023', '2024', '2025', '2026'],
            ['#1f7a3d']
        );

        drawChart('chart3', 'pie',
            [35, 25, 20, 15, 5],
            ['عالي جداً', 'عالي', 'متوسط', 'منخفض', 'لا يوجد'],
            ['#e74c3c', '#ff6b35', '#f39c12', '#2ecc71', '#95a5a6']
        );

        drawChart('chart4', 'bar',
            [30, 25, 20, 15, 10],
            ['اقتصادية', 'تعليمية', 'تقنية', 'هيكلية', 'أخرى'],
            ['#e74c3c', '#3498db', '#f39c12', '#9b59b6', '#95a5a6']
        );
    }

    // Handle resize logic if needed
});

// ============================================
// Active Navigation Link
// ============================================

window.addEventListener('scroll', function () {
    let current = '';

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.style.color = '#1f7a3d';
            link.style.borderBottom = '2px solid #1f7a3d';
        } else {
            link.style.color = '#fff';
            link.style.borderBottom = 'none';
        }
    });
});

// ============================================
// Counter Animation for Statistics
// ============================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = current.toFixed(1);
        }
    }, 16);
}

// Trigger counter animation when element comes into view
document.querySelectorAll('.stat-number').forEach(el => {
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            const text = el.textContent.trim();
            const number = parseFloat(text);
            if (!isNaN(number)) {
                animateCounter(el, number);
            }
            observer.unobserve(el);
        }
    });
    observer.observe(el);
});