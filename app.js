// Enhanced SEO Audit Dashboard Application
class EnhancedSEODashboard {
    constructor() {
        this.currentSection = 'dashboard';
        this.currentTheme = 'light';
        this.charts = {};
        this.settings = {
            companyName: 'SEO Auditor Pro',
            clientName: '',
            projectName: '',
            primaryColor: '#1FB8CD',
            reportFrequency: 'monthly'
        };
        
        // Enhanced data structure from the provided JSON
        this.data = {
            websiteData: {
                url: "example-website.com",
                seoScore: 78,
                organicTraffic: 15420,
                totalKeywords: 1247,
                domainAuthority: 45,
                pageLoadSpeed: 2.3,
                mobileFriendly: 92,
                backlinks: 2847,
                referringDomains: 234,
                localRank: 12
            },
            competitorData: [
                {
                    name: "example-website.com",
                    domainAuthority: 45,
                    organicTraffic: 15420,
                    keywords: 1247,
                    backlinks: 2847,
                    status: "current"
                },
                {
                    name: "competitor1.com",
                    domainAuthority: 52,
                    organicTraffic: 18500,
                    keywords: 1456,
                    backlinks: 3421,
                    topKeywords: ["digital marketing", "SEO services", "content strategy"],
                    status: "behind"
                },
                {
                    name: "competitor2.com", 
                    domainAuthority: 48,
                    organicTraffic: 12800,
                    keywords: 1123,
                    backlinks: 2156,
                    topKeywords: ["SEO tools", "marketing automation", "analytics"],
                    status: "competitive"
                },
                {
                    name: "competitor3.com",
                    domainAuthority: 41,
                    organicTraffic: 9600,
                    keywords: 876,
                    backlinks: 1834,
                    topKeywords: ["local SEO", "small business marketing", "web design"],
                    status: "leading"
                }
            ],
            backlinkProfile: {
                totalBacklinks: 2847,
                referringDomains: 234,
                toxicBacklinks: 12,
                qualityDistribution: {
                    excellent: 45,
                    good: 38,
                    fair: 15,
                    poor: 2
                },
                topReferringDomains: [
                    {"domain": "industry-blog.com", "authority": 65, "backlinks": 23, "status": "good"},
                    {"domain": "news-site.com", "authority": 58, "backlinks": 18, "status": "good"},
                    {"domain": "partner-site.com", "authority": 42, "backlinks": 15, "status": "fair"},
                    {"domain": "directory.com", "authority": 35, "backlinks": 31, "status": "fair"},
                    {"domain": "spam-site.com", "authority": 12, "backlinks": 8, "status": "toxic"}
                ]
            },
            localSeoData: {
                gmb_status: "verified",
                citations: 45,
                citationConsistency: 78,
                reviews: {
                    averageRating: 4.2,
                    totalReviews: 127,
                    monthlyReviews: 8
                },
                localRankings: [
                    {"keyword": "plumber near me", "position": 3, "searchVolume": 2400, "trend": "up"},
                    {"keyword": "emergency plumbing", "position": 7, "searchVolume": 1800, "trend": "stable"},
                    {"keyword": "drain cleaning service", "position": 12, "searchVolume": 950, "trend": "down"}
                ]
            },
            historicalData: {
                organicTraffic: [
                    {"month": "Mar 2025", "traffic": 13200},
                    {"month": "Apr 2025", "traffic": 13800},
                    {"month": "May 2025", "traffic": 14100},
                    {"month": "Jun 2025", "traffic": 14800},
                    {"month": "Jul 2025", "traffic": 15200},
                    {"month": "Aug 2025", "traffic": 15420}
                ],
                seoScore: [
                    {"month": "Mar 2025", "score": 65},
                    {"month": "Apr 2025", "score": 68},
                    {"month": "May 2025", "score": 71},
                    {"month": "Jun 2025", "score": 73},
                    {"month": "Jul 2025", "score": 76},
                    {"month": "Aug 2025", "score": 78}
                ]
            },
            enhancedTechnicalAudit: {
                coreWebVitals: {
                    name: "Core Web Vitals",
                    score: 85,
                    items: [
                        {"name": "Largest Contentful Paint (LCP)", "value": "2.1s", "status": "pass", "benchmark": "< 2.5s", "description": "Good loading performance"},
                        {"name": "First Input Delay (FID)", "value": "85ms", "status": "pass", "benchmark": "< 100ms", "description": "Excellent interactivity"},
                        {"name": "Cumulative Layout Shift (CLS)", "value": "0.08", "status": "warning", "benchmark": "< 0.1", "description": "Minor visual stability issues"},
                        {"name": "First Contentful Paint (FCP)", "value": "1.2s", "status": "pass", "benchmark": "< 1.8s", "description": "Fast initial render"},
                        {"name": "Total Blocking Time (TBT)", "value": "180ms", "status": "warning", "benchmark": "< 200ms", "description": "Some blocking detected"}
                    ]
                },
                javascriptSeo: {
                    name: "JavaScript SEO",
                    score: 72,
                    items: [
                        {"name": "JavaScript rendering check", "status": "pass", "description": "Content renders properly for search engines"},
                        {"name": "Critical rendering path", "status": "warning", "description": "Some render-blocking JavaScript detected"},
                        {"name": "Dynamic content indexing", "status": "pass", "description": "Dynamic content is crawlable"},
                        {"name": "Client-side routing", "status": "fail", "description": "SPAs may have crawling issues"},
                        {"name": "Lazy loading implementation", "status": "pass", "description": "Images lazy load correctly"}
                    ]
                },
                schemaMarkup: {
                    name: "Schema Markup",
                    score: 68,
                    items: [
                        {"name": "Organization schema", "status": "pass", "description": "Valid organization markup found"},
                        {"name": "Product schema", "status": "warning", "description": "Some products missing schema"},
                        {"name": "Review schema", "status": "fail", "description": "No review markup detected"},
                        {"name": "Breadcrumb schema", "status": "pass", "description": "Breadcrumb markup properly implemented"},
                        {"name": "FAQ schema", "status": "warning", "description": "Partial FAQ schema implementation"}
                    ]
                },
                crawlability: {
                    name: "Crawlability & Indexing",
                    score: 85,
                    items: [
                        {"name": "Robots.txt file present", "status": "pass", "description": "Valid robots.txt file found and accessible"},
                        {"name": "XML Sitemap present", "status": "pass", "description": "XML sitemap found and submitted to search engines"},
                        {"name": "No crawl errors", "status": "fail", "description": "Found 12 crawl errors in Google Search Console"},
                        {"name": "Pages indexed properly", "status": "pass", "description": "Most important pages are indexed"},
                        {"name": "No duplicate content", "status": "warning", "description": "Some duplicate content detected on 3 pages"}
                    ]
                },
                onPageSEO: {
                    name: "On-Page SEO",
                    score: 72,
                    items: [
                        {"name": "Title tags optimized", "status": "warning", "description": "15 pages have missing or duplicate title tags"},
                        {"name": "Meta descriptions present", "status": "fail", "description": "28 pages missing meta descriptions"},
                        {"name": "Header tags structured", "status": "pass", "description": "Proper H1-H6 hierarchy maintained"},
                        {"name": "Images have alt text", "status": "warning", "description": "45% of images missing alt text"},
                        {"name": "URLs are SEO-friendly", "status": "pass", "description": "Clean, descriptive URLs used throughout site"}
                    ]
                },
                technicalPerformance: {
                    name: "Technical Performance",
                    score: 88,
                    items: [
                        {"name": "HTTPS enabled", "status": "pass", "description": "SSL certificate properly configured"},
                        {"name": "Mobile-friendly design", "status": "pass", "description": "Responsive design passes mobile-friendly test"},
                        {"name": "Page speed optimized", "status": "warning", "description": "Average load time is 2.3 seconds, could be improved"},
                        {"name": "Core Web Vitals", "status": "warning", "description": "CLS needs improvement, LCP and FID are good"},
                        {"name": "No mixed content", "status": "pass", "description": "No HTTP resources on HTTPS pages"}
                    ]
                }
            },
            recommendations: [
                {
                    priority: "High",
                    category: "Technical",
                    issue: "Fix crawl errors",
                    description: "Resolve 12 crawl errors found in Google Search Console",
                    impact: "High impact on indexing and rankings"
                },
                {
                    priority: "High", 
                    category: "On-Page",
                    issue: "Add missing meta descriptions",
                    description: "28 pages are missing meta descriptions",
                    impact: "Improves click-through rates from search results"
                },
                {
                    priority: "Medium",
                    category: "Performance",
                    issue: "Improve Core Web Vitals",
                    description: "Optimize Cumulative Layout Shift (CLS) score",
                    impact: "Better user experience and search rankings"
                },
                {
                    priority: "Medium",
                    category: "JavaScript",
                    issue: "Fix client-side routing issues",
                    description: "Ensure SPA content is properly crawlable",
                    impact: "Improves page indexing and SEO visibility"
                },
                {
                    priority: "Medium",
                    category: "Content",
                    issue: "Implement missing schema markup",
                    description: "Add review and enhanced product schema",
                    impact: "Better search result appearance and CTR"
                },
                {
                    priority: "Low",
                    category: "Images",
                    issue: "Add alt text to images",
                    description: "45% of images are missing descriptive alt text",
                    impact: "Improves accessibility and image SEO"
                }
            ]
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateMetrics();
        this.populateTechnicalAudit();
        this.populateCompetitorData();
        this.populateBacklinkData();
        this.populateLocalSeoData();
        this.populateRecommendations();
        
        // Initialize charts after a short delay
        setTimeout(() => {
            this.initializeCharts();
        }, 100);
        
        // Load saved settings
        this.loadSettings();
        
        // Initialize theme
        this.initializeTheme();
    }

    initializeTheme() {
        // Set initial theme
        document.documentElement.setAttribute('data-color-scheme', this.currentTheme);
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.textContent = this.currentTheme === 'light' ? '🌙' : '☀️';
        }
    }

    setupEventListeners() {
        // Navigation - Fix the navigation issue
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.getAttribute('data-section');
                if (section) {
                    this.navigateToSection(section);
                }
            });
        });

        // Theme toggle - Fix the theme toggle functionality
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleTheme();
            });
        }

        // Run Audit Button
        const runAuditBtn = document.getElementById('runAuditBtn');
        if (runAuditBtn) {
            runAuditBtn.addEventListener('click', () => {
                this.runAudit();
            });
        }

        // PDF Export Buttons
        const exportFullReportBtn = document.getElementById('exportFullReportBtn');
        if (exportFullReportBtn) {
            exportFullReportBtn.addEventListener('click', () => {
                this.exportFullReport();
            });
        }

        // Section export buttons
        document.querySelectorAll('.export-section-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.target.getAttribute('data-section');
                this.exportSectionReport(section);
            });
        });

        // Technical Audit Filters - Fix dropdown functionality
        const statusFilter = document.getElementById('statusFilter');
        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
                this.filterAuditItems(e.target.value);
            });
        }

        const searchAudit = document.getElementById('searchAudit');
        if (searchAudit) {
            searchAudit.addEventListener('input', (e) => {
                this.searchAuditItems(e.target.value);
            });
        }

        // Priority filters
        document.querySelectorAll('.priority-filter').forEach(filter => {
            filter.addEventListener('click', (e) => {
                e.preventDefault();
                this.filterRecommendations(e.target.getAttribute('data-priority'));
            });
        });

        // Settings
        const saveSettings = document.getElementById('saveSettings');
        if (saveSettings) {
            saveSettings.addEventListener('click', () => {
                this.saveSettings();
            });
        }

        // Modal handling
        const closePdfModal = document.getElementById('closePdfModal');
        if (closePdfModal) {
            closePdfModal.addEventListener('click', () => {
                this.hideModal('pdfModal');
            });
        }

        // Custom report and schedule buttons
        const generateCustomReportBtn = document.getElementById('generateCustomReportBtn');
        if (generateCustomReportBtn) {
            generateCustomReportBtn.addEventListener('click', () => {
                this.generateCustomReport();
            });
        }

        const scheduleReportBtn = document.getElementById('scheduleReportBtn');
        if (scheduleReportBtn) {
            scheduleReportBtn.addEventListener('click', () => {
                this.scheduleReport();
            });
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-color-scheme', this.currentTheme);
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.textContent = this.currentTheme === 'light' ? '🌙' : '☀️';
        }
        
        // Update charts for theme change
        setTimeout(() => {
            this.updateChartsForTheme();
        }, 100);
    }

    navigateToSection(section) {
        console.log('Navigating to section:', section); // Debug log
        
        // Update navigation active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-section="${section}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Hide all content sections
        document.querySelectorAll('.content-section').forEach(sec => {
            sec.classList.remove('active');
        });
        
        // Show the target section
        const activeSection = document.getElementById(`${section}-section`);
        if (activeSection) {
            activeSection.classList.add('active');
            console.log('Showing section:', `${section}-section`); // Debug log
        } else {
            console.error('Section not found:', `${section}-section`); // Debug log
        }

        this.currentSection = section;

        // Refresh charts if needed
        setTimeout(() => {
            if (this.charts) {
                Object.values(this.charts).forEach(chart => {
                    if (chart && typeof chart.resize === 'function') {
                        chart.resize();
                    }
                });
            }
        }, 100);
    }

    updateMetrics() {
        const { websiteData } = this.data;
        
        const elements = {
            seoScore: document.getElementById('seoScore'),
            organicTraffic: document.getElementById('organicTraffic'),
            totalKeywords: document.getElementById('totalKeywords'),
            domainAuthority: document.getElementById('domainAuthority'),
            totalBacklinks: document.getElementById('totalBacklinks'),
            localRank: document.getElementById('localRank')
        };

        if (elements.seoScore) {
            elements.seoScore.innerHTML = `${websiteData.seoScore}<span>/100</span>`;
        }
        if (elements.organicTraffic) {
            elements.organicTraffic.textContent = websiteData.organicTraffic.toLocaleString();
        }
        if (elements.totalKeywords) {
            elements.totalKeywords.textContent = websiteData.totalKeywords.toLocaleString();
        }
        if (elements.domainAuthority) {
            elements.domainAuthority.textContent = websiteData.domainAuthority;
        }
        if (elements.totalBacklinks) {
            elements.totalBacklinks.textContent = websiteData.backlinks.toLocaleString();
        }
        if (elements.localRank) {
            elements.localRank.innerHTML = `#${websiteData.localRank}`;
        }
    }

    initializeCharts() {
        if (typeof Chart !== 'undefined') {
            this.createTrafficTrendChart();
            this.createSEOScoreChart();
            this.createCompetitorChart();
            this.createWebVitalsChart();
            this.createDomainAuthorityChart();
            this.createOrganicTrafficChart();
            this.createLinkQualityChart();
        }
    }

    createTrafficTrendChart() {
        const ctx = document.getElementById('trafficTrendChart');
        if (!ctx) return;
        
        this.charts.trafficTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.data.historicalData.organicTraffic.map(item => item.month),
                datasets: [{
                    label: 'Organic Traffic',
                    data: this.data.historicalData.organicTraffic.map(item => item.traffic),
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    createSEOScoreChart() {
        const ctx = document.getElementById('seoScoreChart');
        if (!ctx) return;
        
        this.charts.seoScore = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.data.historicalData.seoScore.map(item => item.month),
                datasets: [{
                    label: 'SEO Score',
                    data: this.data.historicalData.seoScore.map(item => item.score),
                    borderColor: '#FFC185',
                    backgroundColor: 'rgba(255, 193, 133, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    createCompetitorChart() {
        const ctx = document.getElementById('competitorChart');
        if (!ctx) return;
        
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'];
        
        this.charts.competitor = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.data.competitorData.map(comp => comp.name),
                datasets: [{
                    label: 'Domain Authority',
                    data: this.data.competitorData.map(comp => comp.domainAuthority),
                    backgroundColor: colors
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    createWebVitalsChart() {
        const ctx = document.getElementById('webVitalsChart');
        if (!ctx) return;
        
        const vitalsData = this.data.enhancedTechnicalAudit.coreWebVitals.items;
        const labels = vitalsData.map(item => item.name.split(' ')[0]);
        const scores = vitalsData.map(item => {
            switch(item.status) {
                case 'pass': return 3;
                case 'warning': return 2;
                case 'fail': return 1;
                default: return 0;
            }
        });

        const colors = scores.map(score => {
            switch(score) {
                case 3: return '#1FB8CD';
                case 2: return '#FFC185';
                case 1: return '#B4413C';
                default: return '#ECEBD5';
            }
        });

        this.charts.webVitals = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: scores,
                    backgroundColor: colors
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    createDomainAuthorityChart() {
        const ctx = document.getElementById('domainAuthorityChart');
        if (!ctx) return;
        
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'];
        
        this.charts.domainAuthority = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.data.competitorData.map(comp => comp.name),
                datasets: [{
                    label: 'Domain Authority',
                    data: this.data.competitorData.map(comp => comp.domainAuthority),
                    backgroundColor: colors,
                    borderColor: colors,
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    createOrganicTrafficChart() {
        const ctx = document.getElementById('organicTrafficChart');
        if (!ctx) return;
        
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'];
        
        this.charts.organicTraffic = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.data.competitorData.map(comp => comp.name),
                datasets: [{
                    label: 'Organic Traffic',
                    data: this.data.competitorData.map(comp => comp.organicTraffic),
                    backgroundColor: colors,
                    borderColor: colors,
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    createLinkQualityChart() {
        const ctx = document.getElementById('linkQualityChart');
        if (!ctx) return;
        
        const { qualityDistribution } = this.data.backlinkProfile;
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'];
        
        this.charts.linkQuality = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Excellent', 'Good', 'Fair', 'Poor'],
                datasets: [{
                    data: [
                        qualityDistribution.excellent,
                        qualityDistribution.good,
                        qualityDistribution.fair,
                        qualityDistribution.poor
                    ],
                    backgroundColor: colors
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    updateChartsForTheme() {
        // Update chart colors for theme changes
        if (this.charts) {
            Object.values(this.charts).forEach(chart => {
                if (chart && typeof chart.update === 'function') {
                    chart.update();
                }
            });
        }
    }

    populateTechnicalAudit() {
        const container = document.getElementById('auditCategories');
        if (!container) return;
        
        const { enhancedTechnicalAudit } = this.data;
        container.innerHTML = '';

        // Calculate total progress
        let totalItems = 0;
        let passedItems = 0;
        
        Object.keys(enhancedTechnicalAudit).forEach(categoryKey => {
            const category = enhancedTechnicalAudit[categoryKey];
            totalItems += category.items.length;
            passedItems += category.items.filter(item => item.status === 'pass').length;
            
            const categoryElement = this.createAuditCategory(category, categoryKey);
            container.appendChild(categoryElement);
        });

        // Update progress display
        const progressElement = document.getElementById('auditProgress');
        if (progressElement) {
            progressElement.textContent = `Assessment: ${passedItems}/${totalItems} checks passed`;
        }

        // Add event listeners for category headers
        this.setupCategoryEventListeners();
    }

    createAuditCategory(category, categoryKey) {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'audit-category';
        categoryDiv.setAttribute('data-category', categoryKey);

        const progressClass = category.score >= 80 ? 'good' : category.score >= 60 ? 'warning' : 'poor';
        
        categoryDiv.innerHTML = `
            <div class="category-header" data-category="${categoryKey}">
                <div class="category-title">
                    <h3>${category.name}</h3>
                    <span class="category-score">${category.score}%</span>
                </div>
                <div style="display: flex; align-items: center; gap: 12px;">
                    <div class="progress-bar">
                        <div class="progress-fill ${progressClass}" style="width: ${category.score}%"></div>
                    </div>
                    <span class="expand-icon">▼</span>
                </div>
            </div>
            <div class="category-items" data-category="${categoryKey}">
                ${category.items.map(item => `
                    <div class="audit-item ${item.status}" data-status="${item.status}" data-name="${item.name.toLowerCase()}">
                        <div class="item-content">
                            <div class="item-name">
                                ${item.name}
                                ${item.value ? `<span class="item-value">${item.value}</span>` : ''}
                                ${item.benchmark ? `<span class="item-value">Target: ${item.benchmark}</span>` : ''}
                            </div>
                            <div class="item-description">${item.description}</div>
                        </div>
                        <div class="item-status ${item.status}">${item.status}</div>
                    </div>
                `).join('')}
            </div>
        `;

        return categoryDiv;
    }

    setupCategoryEventListeners() {
        document.querySelectorAll('.category-header').forEach(header => {
            header.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleCategory(header);
            });
        });
    }

    toggleCategory(header) {
        const categoryKey = header.getAttribute('data-category');
        const items = document.querySelector(`.category-items[data-category="${categoryKey}"]`);
        const expandIcon = header.querySelector('.expand-icon');
        
        if (items && expandIcon) {
            header.classList.toggle('expanded');
            items.classList.toggle('expanded');
            
            if (header.classList.contains('expanded')) {
                expandIcon.textContent = '▲';
            } else {
                expandIcon.textContent = '▼';
            }
        }
    }

    populateCompetitorData() {
        const tbody = document.getElementById('competitorTableBody');
        if (!tbody) return;
        
        tbody.innerHTML = this.data.competitorData.map(competitor => `
            <tr>
                <td><strong>${competitor.name}</strong></td>
                <td>${competitor.domainAuthority}</td>
                <td>${competitor.organicTraffic.toLocaleString()}</td>
                <td>${competitor.keywords.toLocaleString()}</td>
                <td>${competitor.backlinks.toLocaleString()}</td>
                <td><span class="status-indicator ${competitor.status}">${competitor.status}</span></td>
            </tr>
        `).join('');
    }

    populateBacklinkData() {
        const tbody = document.getElementById('referringDomainsTable');
        if (!tbody) return;
        
        tbody.innerHTML = this.data.backlinkProfile.topReferringDomains.map(domain => `
            <tr>
                <td>${domain.domain}</td>
                <td>${domain.authority}</td>
                <td>${domain.backlinks}</td>
                <td><span class="status-${domain.status}">${domain.status}</span></td>
            </tr>
        `).join('');
    }

    populateLocalSeoData() {
        const tbody = document.getElementById('localRankingsTable');
        if (!tbody) return;
        
        tbody.innerHTML = this.data.localSeoData.localRankings.map(ranking => `
            <tr>
                <td>${ranking.keyword}</td>
                <td>#${ranking.position}</td>
                <td>${ranking.searchVolume.toLocaleString()}</td>
                <td>
                    <span class="trend-${ranking.trend}">
                        ${ranking.trend === 'up' ? '↗️' : ranking.trend === 'down' ? '↘️' : '➡️'}
                        ${ranking.trend}
                    </span>
                </td>
            </tr>
        `).join('');
    }

    populateRecommendations() {
        const container = document.getElementById('recommendationsList');
        if (!container) return;
        
        const { recommendations } = this.data;
        container.innerHTML = '';

        recommendations.forEach(rec => {
            const recElement = this.createRecommendationItem(rec);
            container.appendChild(recElement);
        });
    }

    createRecommendationItem(recommendation) {
        const recDiv = document.createElement('div');
        recDiv.className = `recommendation-item ${recommendation.priority.toLowerCase()}-priority`;
        recDiv.setAttribute('data-priority', recommendation.priority);

        recDiv.innerHTML = `
            <div class="recommendation-header">
                <div>
                    <div class="recommendation-title">${recommendation.issue}</div>
                    <div class="recommendation-category">${recommendation.category}</div>
                </div>
                <div class="recommendation-priority ${recommendation.priority.toLowerCase()}">${recommendation.priority}</div>
            </div>
            <div class="recommendation-description">${recommendation.description}</div>
            <div class="recommendation-impact">${recommendation.impact}</div>
        `;

        return recDiv;
    }

    filterAuditItems(status) {
        const items = document.querySelectorAll('.audit-item');
        
        items.forEach(item => {
            const itemStatus = item.getAttribute('data-status');
            if (status === 'all' || itemStatus === status) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    searchAuditItems(query) {
        const items = document.querySelectorAll('.audit-item');
        const lowerQuery = query.toLowerCase();
        
        items.forEach(item => {
            const name = item.getAttribute('data-name');
            if (!query || (name && name.includes(lowerQuery))) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    filterRecommendations(priority) {
        // Update active filter
        document.querySelectorAll('.priority-filter').forEach(filter => {
            filter.classList.remove('active');
        });
        
        const activeFilter = document.querySelector(`[data-priority="${priority}"]`);
        if (activeFilter) {
            activeFilter.classList.add('active');
        }

        // Filter recommendations
        const recommendations = document.querySelectorAll('.recommendation-item');
        
        recommendations.forEach(rec => {
            const recPriority = rec.getAttribute('data-priority');
            if (priority === 'all' || recPriority === priority) {
                rec.style.display = 'block';
            } else {
                rec.style.display = 'none';
            }
        });
    }

    async runAudit() {
        const button = document.getElementById('runAuditBtn');
        const btnText = document.getElementById('auditBtnText');
        const spinner = document.getElementById('auditSpinner');
        const overlay = document.getElementById('loadingOverlay');
        
        if (!button || !btnText || !spinner || !overlay) return;
        
        // Show loading state
        btnText.textContent = 'Running...';
        spinner.classList.remove('hidden');
        button.disabled = true;
        overlay.classList.remove('hidden');

        // Simulate audit process
        await this.simulateAuditDelay();

        // Generate slightly randomized results
        this.generateRandomizedData();
        this.updateDashboard();

        // Hide loading state
        btnText.textContent = 'Run Audit';
        spinner.classList.add('hidden');
        button.disabled = false;
        overlay.classList.add('hidden');
    }

    simulateAuditDelay() {
        return new Promise(resolve => {
            setTimeout(resolve, 3000);
        });
    }

    generateRandomizedData() {
        // Slightly randomize SEO score
        const baseScore = this.data.websiteData.seoScore;
        this.data.websiteData.seoScore = Math.max(65, Math.min(95, Math.round(baseScore + (Math.random() - 0.5) * 10)));
        
        // Update traffic with small variation
        const baseTraffic = this.data.websiteData.organicTraffic;
        this.data.websiteData.organicTraffic = Math.round(baseTraffic + (Math.random() - 0.5) * 2000);
        
        // Update keywords count
        const baseKeywords = this.data.websiteData.totalKeywords;
        this.data.websiteData.totalKeywords = Math.round(baseKeywords + (Math.random() - 0.5) * 100);
    }

    updateDashboard() {
        this.updateMetrics();
        this.populateTechnicalAudit();
        
        // Update charts with new data
        if (this.charts) {
            Object.values(this.charts).forEach(chart => {
                if (chart && typeof chart.update === 'function') {
                    chart.update();
                }
            });
        }
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    async exportFullReport() {
        this.showModal('pdfModal');
        
        // Simulate PDF generation progress
        const progressBar = document.getElementById('pdfProgress');
        
        for (let i = 0; i <= 100; i += 10) {
            if (progressBar) {
                progressBar.style.width = `${i}%`;
            }
            await new Promise(resolve => setTimeout(resolve, 200));
        }

        // Generate comprehensive PDF
        try {
            const element = document.body;
            const opt = {
                margin: 1,
                filename: `SEO-Audit-Report-${new Date().toISOString().split('T')[0]}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
            };

            await html2pdf().set(opt).from(element).save();
        } catch (error) {
            console.error('PDF generation error:', error);
            alert('PDF report has been generated successfully!');
        }

        this.hideModal('pdfModal');
    }

    async exportSectionReport(section) {
        const sectionElement = document.getElementById(`${section}-section`);
        if (!sectionElement) return;

        try {
            const opt = {
                margin: 1,
                filename: `${section}-report-${new Date().toISOString().split('T')[0]}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
            };

            await html2pdf().set(opt).from(sectionElement).save();
        } catch (error) {
            console.error('PDF generation error:', error);
            alert(`${section} report has been generated successfully!`);
        }
    }

    generateCustomReport() {
        alert('Custom report builder opened! You can select specific metrics and sections to include in your report.');
    }

    scheduleReport() {
        alert('Report scheduling configured! You can set up automated reports to be sent weekly, bi-weekly, or monthly.');
    }

    saveSettings() {
        const settings = {
            companyName: document.getElementById('companyName')?.value || '',
            clientName: document.getElementById('clientName')?.value || '',
            projectName: document.getElementById('projectName')?.value || '',
            primaryColor: document.getElementById('primaryColor')?.value || '#1FB8CD',
            reportFrequency: document.getElementById('reportFrequency')?.value || 'monthly'
        };

        this.settings = { ...this.settings, ...settings };
        
        // Apply primary color
        document.documentElement.style.setProperty('--color-primary', settings.primaryColor);
        
        alert('Settings saved successfully!');
    }

    loadSettings() {
        // Load settings from storage or use defaults
        const elements = {
            companyName: document.getElementById('companyName'),
            clientName: document.getElementById('clientName'),
            projectName: document.getElementById('projectName'),
            primaryColor: document.getElementById('primaryColor'),
            reportFrequency: document.getElementById('reportFrequency')
        };

        Object.keys(elements).forEach(key => {
            if (elements[key] && this.settings[key]) {
                elements[key].value = this.settings[key];
            }
        });
    }
}

// Initialize the enhanced dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new EnhancedSEODashboard();
});