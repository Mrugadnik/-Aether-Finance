// Aether Finance - Main JavaScript File

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    const pages = document.querySelectorAll('.page-transition');
    
    // Chart instances
    let cashFlowChart, portfolioPieChart, transactionFlowChart, categoryPieChart;
    let portfolioChart, allocationChart, sectorChart;
    let assetAllocationChart, sectorDistributionChart, riskAnalysisChart;
    
    // Initialize charts when page loads
    initializeCharts();
    
    function initializeCharts() {
        // Cash Flow Chart
        const cashFlowCtx = document.getElementById('cashFlowChart');
        if (cashFlowCtx) {
            cashFlowChart = new Chart(cashFlowCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Cash Flow',
                        data: [45000, 52000, 48000, 61000, 55000, 67000],
                        borderColor: '#e0b6ff',
                        backgroundColor: 'rgba(224, 182, 255, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#e0b6ff',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 5,
                        pointHoverRadius: 7
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: 'rgba(45, 52, 73, 0.9)',
                            titleColor: '#dae2fd',
                            bodyColor: '#dae2fd',
                            borderColor: '#e0b6ff',
                            borderWidth: 1,
                            padding: 12,
                            callbacks: {
                                label: function(context) {
                                    return '₹' + context.parsed.y.toLocaleString('en-IN');
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                color: 'rgba(208, 194, 213, 0.1)',
                                borderColor: 'rgba(208, 194, 213, 0.2)'
                            },
                            ticks: {
                                color: '#d0c2d5'
                            }
                        },
                        y: {
                            grid: {
                                color: 'rgba(208, 194, 213, 0.1)',
                                borderColor: 'rgba(208, 194, 213, 0.2)'
                            },
                            ticks: {
                                color: '#d0c2d5',
                                callback: function(value) {
                                    return '₹' + (value / 1000) + 'k';
                                }
                            }
                        }
                    }
                }
            });
        }
        
        // Portfolio Performance Chart
        const portfolioCtx = document.getElementById('portfolioChart');
        if (portfolioCtx) {
            portfolioChart = new Chart(portfolioCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    datasets: [{
                        label: 'Portfolio Value',
                        data: [650000, 680000, 695000, 720000, 735000, 710000, 725000, 740000, 755000, 770000, 780000, 785240],
                        borderColor: '#e0b6ff',
                        backgroundColor: 'rgba(224, 182, 255, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#e0b6ff',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 5,
                        pointHoverRadius: 7
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: 'rgba(45, 52, 73, 0.9)',
                            titleColor: '#dae2fd',
                            bodyColor: '#dae2fd',
                            borderColor: '#e0b6ff',
                            borderWidth: 1,
                            padding: 12,
                            callbacks: {
                                label: function(context) {
                                    return '₹' + context.parsed.y.toLocaleString('en-IN');
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                color: 'rgba(208, 194, 213, 0.1)',
                                borderColor: 'rgba(208, 194, 213, 0.2)'
                            },
                            ticks: {
                                color: '#d0c2d5'
                            }
                        },
                        y: {
                            grid: {
                                color: 'rgba(208, 194, 213, 0.1)',
                                borderColor: 'rgba(208, 194, 213, 0.2)'
                            },
                            ticks: {
                                color: '#d0c2d5',
                                callback: function(value) {
                                    return '₹' + (value / 1000) + 'k';
                                }
                            }
                        }
                    }
                }
            });
        }
        
        // Asset Allocation Pie Chart
        const assetAllocationCtx = document.getElementById('assetAllocationChart');
        if (assetAllocationCtx) {
            assetAllocationChart = new Chart(assetAllocationCtx, {
                type: 'pie',
                data: {
                    labels: ['Equity', 'Debt', 'Gold', 'Cash'],
                    datasets: [{
                        data: [45, 30, 15, 10],
                        backgroundColor: [
                            '#e0b6ff',
                            '#a2e7ff',
                            '#ffb1c3',
                            '#4ade80'
                        ],
                        borderWidth: 3,
                        borderColor: '#0b1326',
                        hoverOffset: 15,
                        hoverBorderWidth: 3,
                        hoverBorderColor: '#e0b6ff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {
                        animateScale: true,
                        animateRotate: true,
                        duration: 1500,
                        easing: 'easeInOutQuart'
                    },
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: 'rgba(45, 52, 73, 0.95)',
                            titleColor: '#dae2fd',
                            bodyColor: '#dae2fd',
                            borderColor: '#e0b6ff',
                            borderWidth: 2,
                            padding: 15,
                            displayColors: true,
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.parsed || 0;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = ((value / total) * 100).toFixed(1);
                                    const amount = ((1248390.42 * percentage) / 100).toLocaleString('en-IN', {
                                        style: 'currency',
                                        currency: 'INR',
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 0
                                    });
                                    return `${label}: ${percentage}% (₹${amount})`;
                                }
                            }
                        }
                    },
                    onClick: function(event, elements) {
                        if (elements.length > 0) {
                            const index = elements[0].index;
                            const label = this.data.labels[index];
                            const value = this.data.datasets[0].data[index];
                            showAssetDetails(label, value);
                        }
                    }
                }
            });
        }
        
        // Sector Distribution Pie Chart
        const sectorDistributionCtx = document.getElementById('sectorDistributionChart');
        if (sectorDistributionCtx) {
            sectorDistributionChart = new Chart(sectorDistributionCtx, {
                type: 'pie',
                data: {
                    labels: ['Technology', 'Banking', 'Pharma', 'Others'],
                    datasets: [{
                        data: [35, 25, 20, 20],
                        backgroundColor: [
                            '#3b82f6',
                            '#10b981',
                            '#a855f7',
                            '#f97316'
                        ],
                        borderWidth: 3,
                        borderColor: '#0b1326',
                        hoverOffset: 15,
                        hoverBorderWidth: 3,
                        hoverBorderColor: '#3b82f6'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {
                        animateScale: true,
                        animateRotate: true,
                        duration: 1500,
                        easing: 'easeInOutQuart'
                    },
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: 'rgba(45, 52, 73, 0.95)',
                            titleColor: '#dae2fd',
                            bodyColor: '#dae2fd',
                            borderColor: '#3b82f6',
                            borderWidth: 2,
                            padding: 15,
                            displayColors: true,
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.parsed || 0;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = ((value / total) * 100).toFixed(1);
                                    const amount = ((785200 * percentage) / 100).toLocaleString('en-IN', {
                                        style: 'currency',
                                        currency: 'INR',
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 0
                                    });
                                    return `${label}: ${percentage}% (₹${amount})`;
                                }
                            }
                        }
                    },
                    onClick: function(event, elements) {
                        if (elements.length > 0) {
                            const index = elements[0].index;
                            const label = this.data.labels[index];
                            const value = this.data.datasets[0].data[index];
                            showSectorDetails(label, value);
                        }
                    }
                }
            });
        }
        
        // Risk Analysis Pie Chart
        const riskAnalysisCtx = document.getElementById('riskAnalysisChart');
        if (riskAnalysisCtx) {
            riskAnalysisChart = new Chart(riskAnalysisCtx, {
                type: 'pie',
                data: {
                    labels: ['Low Risk', 'Medium Risk', 'High Risk'],
                    datasets: [{
                        data: [40, 45, 15],
                        backgroundColor: [
                            '#4ade80',
                            '#eab308',
                            '#ef4444'
                        ],
                        borderWidth: 3,
                        borderColor: '#0b1326',
                        hoverOffset: 15,
                        hoverBorderWidth: 3,
                        hoverBorderColor: '#4ade80'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {
                        animateScale: true,
                        animateRotate: true,
                        duration: 1500,
                        easing: 'easeInOutQuart'
                    },
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: 'rgba(45, 52, 73, 0.95)',
                            titleColor: '#dae2fd',
                            bodyColor: '#dae2fd',
                            borderColor: '#4ade80',
                            borderWidth: 2,
                            padding: 15,
                            displayColors: true,
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.parsed || 0;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = ((value / total) * 100).toFixed(1);
                                    const amount = ((1248390.42 * percentage) / 100).toLocaleString('en-IN', {
                                        style: 'currency',
                                        currency: 'INR',
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 0
                                    });
                                    const riskScore = label === 'Low Risk' ? 'A+' : label === 'Medium Risk' ? 'B+' : 'C';
                                    return `${label}: ${percentage}% (₹${amount}) - Risk: ${riskScore}`;
                                }
                            }
                        }
                    },
                    onClick: function(event, elements) {
                        if (elements.length > 0) {
                            const index = elements[0].index;
                            const label = this.data.labels[index];
                            const value = this.data.datasets[0].data[index];
                            showRiskDetails(label, value);
                        }
                    }
                }
            });
        }
    }
    
    // Helper functions for showing details
    function showAssetDetails(label, value) {
        const total = 1248390.42;
        const percentage = ((value / total) * 100).toFixed(1);
        const amount = ((total * percentage) / 100).toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
        
        console.log(`Asset Details - ${label}: ${value}% (₹${amount})`);
    }
    
    function showSectorDetails(label, value) {
        const total = 785200;
        const percentage = ((value / total) * 100).toFixed(1);
        const amount = ((total * percentage) / 100).toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
        
        console.log(`Sector Details - ${label}: ${value}% (₹${amount})`);
    }
    
    function showRiskDetails(label, value) {
        const total = 1248390.42;
        const percentage = ((value / total) * 100).toFixed(1);
        const amount = ((total * percentage) / 100).toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
        const riskScore = label === 'Low Risk' ? 'A+' : label === 'Medium Risk' ? 'B+' : 'C';
        
        console.log(`Risk Details - ${label}: ${value}% (₹${amount}) - Risk: ${riskScore}`);
    }
    
    // Page switching functionality
    function switchPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('page-active');
        });
        
        const targetPage = document.getElementById(pageId + '-page');
        if (targetPage) {
            targetPage.classList.add('page-active');
        }
        
        navItems.forEach(item => {
            item.classList.remove('bg-white', 'dark:bg-slate-900', 'text-violet-600', 'dark:text-violet-400', 'rounded-full', 'shadow-sm', 'hover:translate-x-1');
        });
        
        mobileNavItems.forEach(item => {
            item.classList.remove('text-primary', 'bg-surface-container-highest');
        });
        
        const activeNavItem = document.querySelector(`[data-page="${pageId}"]`);
        const activeMobileNavItem = document.querySelector(`.mobile-nav-item[data-page="${pageId}"]`);
        
        if (activeNavItem) {
            activeNavItem.classList.add('bg-white', 'dark:bg-slate-900', 'text-violet-600', 'dark:text-violet-400', 'rounded-full', 'shadow-sm', 'hover:translate-x-1');
        }
        
        if (activeMobileNavItem) {
            activeMobileNavItem.classList.add('text-primary', 'bg-surface-container-highest');
        }
    }
    
    // Navigation event listeners
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            switchPage(this.dataset.page);
        });
    });
    
    mobileNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            switchPage(this.dataset.page);
        });
    });
    
    // Performance filter functionality
    document.addEventListener('click', function(e) {
        // Cash flow period filters
        if (e.target.classList.contains('chart-filter')) {
            const period = e.target.dataset.period;
            
            // Update button states
            document.querySelectorAll('.chart-filter').forEach(btn => {
                btn.classList.remove('bg-surface-container-highest');
                btn.classList.add('text-on-surface-variant');
            });
            
            e.target.classList.remove('text-on-surface-variant');
            e.target.classList.add('bg-surface-container-highest');
            
            // Update chart data based on period
            updateDashboardChartsForTime(period);
        }
    });
    
    // Time filter update functions
    function updateDashboardChartsForTime(timeFilter) {
        let cashFlowData, portfolioData;
        
        switch(timeFilter) {
            case '1M':
                cashFlowData = [45000, 52000, 48000, 61000, 55000, 67000];
                portfolioData = [710000, 725000, 740000, 755000, 770000, 780000, 785240];
                break;
            case '6M':
                cashFlowData = [45000, 52000, 48000, 61000, 55000, 67000];
                portfolioData = [650000, 680000, 695000, 720000, 735000, 710000, 725000, 740000, 755000, 770000, 780000, 785240];
                break;
            case '1Y':
                cashFlowData = [45000, 52000, 48000, 61000, 55000, 67000];
                portfolioData = [650000, 680000, 695000, 720000, 735000, 710000, 725000, 740000, 755000, 770000, 780000, 785240];
                break;
            default:
                cashFlowData = [45000, 52000, 48000, 61000, 55000, 67000];
                portfolioData = [710000, 725000, 740000, 755000, 770000, 780000, 785240];
        }
        
        // Update cash flow chart
        if (cashFlowChart) {
            cashFlowChart.data.datasets[0].data = cashFlowData;
            cashFlowChart.update();
        }
        
        // Update portfolio chart
        if (portfolioChart) {
            portfolioChart.data.datasets[0].data = portfolioData;
            portfolioChart.update();
        }
    }
    
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (mobileMenu && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            mobileMenu.classList.add('hidden');
        }
    });
});
