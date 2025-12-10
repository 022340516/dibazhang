// ===== 数据可视化展示平台 - 10类图表完整实现 =====

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// ===== 应用初始化 =====
function initApp() {
    initNavigation();
    initCharts();
    initInteractions();
    initAnimations();
    initChartTypeSelectors();
}

// ===== 导航功能初始化 =====
function initNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const chartCards = document.querySelectorAll('.chart-card');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的活动状态
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // 添加当前按钮的活动状态
            this.classList.add('active');
            
            const category = this.dataset.category;
            filterCharts(category, chartCards);
        });
    });
}

// ===== 图表筛选功能 =====
function filterCharts(category, chartCards) {
    chartCards.forEach((card, index) => {
        const cardCategory = card.dataset.category;
        
        if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
            // 重新添加动画效果
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = `fadeInUp 0.6s ease forwards`;
                card.style.animationDelay = `${(index % 6) * 0.1}s`;
            }, 50);
        } else {
            card.classList.add('hidden');
        }
    });
}

// ===== 图表数据存储 =====
const chartData = {};

// ===== 图表初始化 =====
function initCharts() {
    // 使用setTimeout确保动画按顺序加载
    setTimeout(() => createPressureChart(), 100);      // 图表1
    setTimeout(() => createTrendChart(), 200);         // 图表2
    setTimeout(() => createReturnChart(), 300);       // 图表3
    setTimeout(() => createTrainingChart(), 400);      // 图表4
    setTimeout(() => createProjectChart(), 500);       // 图表5
    setTimeout(() => createAgeGenderChart(), 600);     // 图表6
    setTimeout(() => createFunnelChart(), 700);       // 图表7
    setTimeout(() => createBudgetChart(), 800);       // 图表8
    setTimeout(() => createCategoryChart(), 900);     // 图表9
    setTimeout(() => createTimeChart(), 1000);        // 图表10
}

// ===== 图表1: 气压强度二维分布图 =====
function createPressureChart() {
    const ctx = document.getElementById('pressureChart').getContext('2d');
    
    // 生成气压分布数据
    const pressureData = [];
    const labels = [];
    
    for (let x = 0; x <= 4; x += 0.2) {
        for (let y = -2; y <= 2; y += 0.2) {
            // 模拟气压强度分布 (基于高斯分布)
            const distance = Math.sqrt(Math.pow(x - 2, 2) + Math.pow(y, 2));
            const pressure = 2 * Math.exp(-distance * distance / 2) + (Math.random() - 0.5) * 0.5;
            pressureData.push({
                x: x,
                y: y,
                v: Math.max(-2, Math.min(2, pressure))
            });
            labels.push(`(${x.toFixed(1)}, ${y.toFixed(1)})`);
        }
    }
    
    // 存储数据
    chartData.pressureChart = {
        labels: labels,
        pressureData: pressureData
    };
    
    new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: '气压强度',
                data: pressureData,
                backgroundColor: pressureData.map(d => {
                    if (d.v < -1) return 'rgba(59, 130, 246, 0.8)';  // 蓝色（负压强）
                    if (d.v < 0) return 'rgba(147, 197, 253, 0.8)'; // 浅蓝色
                    if (d.v < 1) return 'rgba(251, 191, 36, 0.8)';  // 黄色
                    return 'rgba(239, 68, 68, 0.8)';                 // 红色（正压强）
                }),
                borderColor: pressureData.map(d => {
                    if (d.v < -1) return 'rgba(59, 130, 246, 1)';
                    if (d.v < 0) return 'rgba(147, 197, 253, 1)';
                    if (d.v < 1) return 'rgba(251, 191, 36, 1)';
                    return 'rgba(239, 68, 68, 1)';
                }),
                borderWidth: 1,
                pointRadius: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const point = context.raw;
                            return `坐标: (${point.x.toFixed(1)}, ${point.y.toFixed(1)}), 气压: ${point.v.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    position: 'bottom',
                    min: 0,
                    max: 4,
                    title: {
                        display: true,
                        text: 'X 轴坐标'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y: {
                    min: -2,
                    max: 2,
                    title: {
                        display: true,
                        text: 'Y 轴坐标'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 图表2: 正负坐标数据趋势图 =====
function createTrendChart() {
    const ctx = document.getElementById('trendChart').getContext('2d');
    
    // 生成正负坐标数据
    const xValues = [];
    const yValues1 = []; // 第一条曲线
    const yValues2 = []; // 第二条曲线
    const scatterData1 = [];
    const scatterData2 = [];
    
    for (let x = -3; x <= 3; x += 0.5) {
        xValues.push(x);
        yValues1.push(Math.sin(x) * 2 + (Math.random() - 0.5) * 0.5);
        yValues2.push(Math.cos(x) * 1.5 + (Math.random() - 0.5) * 0.3);
        
        if (x % 1 === 0) {
            scatterData1.push({ x: x, y: yValues1[yValues1.length - 1] });
            scatterData2.push({ x: x, y: yValues2[yValues2.length - 1] });
        }
    }
    
    // 存储数据
    chartData.trendChart = {
        labels: xValues,
        yValues1: yValues1,
        yValues2: yValues2,
        scatterData1: scatterData1,
        scatterData2: scatterData2
    };
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: xValues,
            datasets: [
                {
                    label: '数据趋势1',
                    data: yValues1,
                    borderColor: 'rgba(99, 102, 241, 1)',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                },
                {
                    label: '数据趋势2',
                    data: yValues2,
                    borderColor: 'rgba(236, 72, 153, 1)',
                    backgroundColor: 'rgba(236, 72, 153, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                },
                {
                    label: '数据点1',
                    data: scatterData1,
                    backgroundColor: 'rgba(99, 102, 241, 1)',
                    borderColor: '#fff',
                    borderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    showLine: false
                },
                {
                    label: '数据点2',
                    data: scatterData2,
                    backgroundColor: 'rgba(236, 72, 153, 1)',
                    borderColor: '#fff',
                    borderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    showLine: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    min: -3,
                    max: 3,
                    title: {
                        display: true,
                        text: 'X 轴'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y: {
                    min: -3,
                    max: 3,
                    title: {
                        display: true,
                        text: 'Y 轴'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 图表3: 收益率随天数变化图 =====
function createReturnChart() {
    const ctx = document.getElementById('returnChart').getContext('2d');
    
    const days = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const returns = [1.2, -0.8, 2.1, 1.5, -1.9, 2.8, 0.7, -1.2, 1.8, 2.3];
    
    // 计算移动平均
    const movingAvg = [];
    for (let i = 0; i < returns.length; i++) {
        let sum = 0;
        let count = 0;
        for (let j = Math.max(0, i - 2); j <= Math.min(i + 2, returns.length - 1); j++) {
            sum += returns[j];
            count++;
        }
        movingAvg.push(sum / count);
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: days,
            datasets: [
                {
                    label: '日收益率',
                    data: returns,
                    borderColor: 'rgba(16, 185, 129, 1)',
                    backgroundColor: returns.map(r => r >= 0 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'),
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3,
                    pointBackgroundColor: returns.map(r => r >= 0 ? 'rgba(16, 185, 129, 1)' : 'rgba(239, 68, 68, 1)'),
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                },
                {
                    label: '5日移动平均',
                    data: movingAvg,
                    borderColor: 'rgba(245, 158, 11, 1)',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 3,
                    borderDash: [5, 5]
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '天数'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y: {
                    min: -2,
                    max: 3,
                    title: {
                        display: true,
                        text: '收益率 (%)'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 图表4: 员工培训前后对比图 =====
function createTrainingChart() {
    const ctx = document.getElementById('trainingChart').getContext('2d');
    
    const employees = ['张三', '李四', '王五', '赵六', '孙七'];
    const beforeScores = [55, 62, 71, 68, 73];
    const afterScores = [78, 85, 88, 82, 90];
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: employees,
            datasets: [
                {
                    label: '培训前',
                    data: beforeScores,
                    backgroundColor: 'rgba(59, 130, 246, 0.8)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 2,
                    borderRadius: 8,
                    barPercentage: 0.8
                },
                {
                    label: '培训后',
                    data: afterScores,
                    backgroundColor: 'rgba(16, 185, 129, 0.8)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 2,
                    borderRadius: 8,
                    barPercentage: 0.8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    min: 0,
                    max: 100,
                    title: {
                        display: true,
                        text: '考核分数'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        stepSize: 20
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 图表5: 项目各阶段耗时统计图 =====
function createProjectChart() {
    const ctx = document.getElementById('projectChart').getContext('2d');
    
    const phases = ['正式发布', '内部测试', '原型开发', '产品设计', '市场调研'];
    const durations = [2, 8, 15, 10, 20];
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: phases,
            datasets: [{
                label: '耗时 (天)',
                data: durations,
                backgroundColor: [
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(139, 92, 246, 0.8)'
                ],
                borderColor: [
                    'rgba(239, 68, 68, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(59, 130, 246, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(139, 92, 246, 1)'
                ],
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    min: 0,
                    max: 25,
                    title: {
                        display: true,
                        text: '耗时 (天)'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y: {
                    grid: {
                        display: false
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 图表6: 不同年龄段男女数据对比图 =====
function createAgeGenderChart() {
    const ctx = document.getElementById('ageGenderChart').getContext('2d');
    
    const ageGroups = ['0-19岁', '20-29岁', '30-39岁', '40-49岁', '50+岁'];
    const male = [-15, -35, -40, -25, -20];
    const female = [12, 30, 38, 22, 18];
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ageGroups,
            datasets: [
                {
                    label: '男性',
                    data: male,
                    backgroundColor: 'rgba(59, 130, 246, 0.8)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 2,
                    borderRadius: 8
                },
                {
                    label: '女性',
                    data: female,
                    backgroundColor: 'rgba(236, 72, 153, 0.8)',
                    borderColor: 'rgba(236, 72, 153, 1)',
                    borderWidth: 2,
                    borderRadius: 8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    min: -40,
                    max: 40,
                    title: {
                        display: true,
                        text: '人数'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        callback: function(value) {
                            return Math.abs(value);
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 图表7: 2023 Q4 客户转化漏斗图 =====
function createFunnelChart() {
    const ctx = document.getElementById('funnelChart').getContext('2d');
    
    const stages = ['潜在客户', '初步沟通', '方案演示', '商务谈判', '赢单'];
    const percentages = [100, 50, 20, 10, 4];
    const counts = [1000, 500, 200, 100, 40];
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: stages,
            datasets: [{
                label: '客户数量',
                data: counts,
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)',
                    'rgba(139, 92, 246, 0.8)',
                    'rgba(236, 72, 153, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(16, 185, 129, 0.8)'
                ],
                borderColor: [
                    'rgba(99, 102, 241, 1)',
                    'rgba(139, 92, 246, 1)',
                    'rgba(236, 72, 153, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(16, 185, 129, 1)'
                ],
                borderWidth: 2,
                borderRadius: 8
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
                    callbacks: {
                        label: function(context) {
                            return `客户数: ${context.raw} (${percentages[context.dataIndex]}%)`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '客户数量'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 图表8: 收支金额分类统计图 =====
function createBudgetChart() {
    const ctx = document.getElementById('budgetChart').getContext('2d');
    
    const categories = ['工资', '奖金', '储蓄', '房租', '交通', '餐饮'];
    const amounts = [8000, 3000, 2000, 5000, 1500, 9000];
    const total = amounts.reduce((sum, val) => sum + val, 0);
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: amounts,
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)',
                    'rgba(139, 92, 246, 0.8)',
                    'rgba(236, 72, 153, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(59, 130, 246, 0.8)'
                ],
                borderColor: '#fff',
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'right'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const percentage = ((context.raw / total) * 100).toFixed(1);
                            return `${context.label}: ¥${context.raw} (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                animateScale: false,
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 图表9: A-F类别数值对比图 =====
function createCategoryChart() {
    const ctx = document.getElementById('categoryChart').getContext('2d');
    
    const categories = ['A', 'B', 'C', 'D', 'E', 'F'];
    const values = [95, 75, 115, 60, 88, 42];
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: categories,
            datasets: [{
                label: '数值',
                data: values,
                backgroundColor: values.map(v => {
                    if (v >= 100) return 'rgba(16, 185, 129, 0.8)';  // 绿色
                    if (v >= 80) return 'rgba(245, 158, 11, 0.8)';  // 黄色
                    if (v >= 60) return 'rgba(99, 102, 241, 0.8)';  // 蓝色
                    return 'rgba(239, 68, 68, 0.8)';                 // 红色
                }),
                borderColor: values.map(v => {
                    if (v >= 100) return 'rgba(16, 185, 129, 1)';
                    if (v >= 80) return 'rgba(245, 158, 11, 1)';
                    if (v >= 60) return 'rgba(99, 102, 241, 1)';
                    return 'rgba(239, 68, 68, 1)';
                }),
                borderWidth: 2,
                borderRadius: 8,
                barPercentage: 0.7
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
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    min: 0,
                    max: 120,
                    title: {
                        display: true,
                        text: '数值'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 图表10: 时间分配占比图 =====
function createTimeChart() {
    const ctx = document.getElementById('timeChart').getContext('2d');
    
    const activities = ['社团活动', '兼职', '自习', '娱乐'];
    const percentages = [20, 30, 35, 15];
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: activities,
            datasets: [{
                label: '时间分配',
                data: percentages,
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: 'rgba(99, 102, 241, 1)',
                borderWidth: 3,
                pointBackgroundColor: 'rgba(99, 102, 241, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.raw}%`;
                        }
                    }
                }
            },
            scales: {
                r: {
                    min: 0,
                    max: 40,
                    ticks: {
                        stepSize: 10,
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    pointLabels: {
                        font: {
                            size: 12,
                            weight: '500'
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// ===== 交互功能初始化 =====
function initInteractions() {
    const chartCards = document.querySelectorAll('.chart-card');
    
    chartCards.forEach(card => {
        // 点击选中效果
        card.addEventListener('click', function() {
            // 移除其他卡片的选中状态
            chartCards.forEach(c => c.classList.remove('selected'));
            // 添加当前卡片的选中状态
            this.classList.add('selected');
            
            // 创建点击波纹效果
            createClickEffect(this, event);
        });
        
        // 悬停效果增强
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('selected')) {
                this.style.transform = 'translateY(-12px) scale(1.02)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('selected')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
    
    // 键盘导航支持
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            chartCards.forEach(card => card.classList.remove('selected'));
        }
    });
}

// ===== 动画效果初始化 =====
function initAnimations() {
    // 滚动显示动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('hidden')) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.chart-card').forEach(card => {
        observer.observe(card);
    });
    
    // 标题动画
    const title = document.querySelector('.main-title');
    if (title) {
        title.style.animation = 'pulse 3s ease-in-out infinite';
    }
}

// ===== 创建点击效果 =====
function createClickEffect(element, event) {
    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'rippleEffect 0.6s ease-out';
    
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ===== 添加波纹动画样式 =====
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        from {
            width: 20px;
            height: 20px;
            opacity: 1;
        }
        to {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== 窗口调整大小处理 =====
window.addEventListener('resize', function() {
    // 重新渲染图表以适应新尺寸
    setTimeout(() => {
        Chart.helpers.each(Chart.instances, function(instance) {
            instance.resize();
        });
    }, 300);
});

// ===== 图表数据刷新功能 =====
window.refreshChartData = function(chartId) {
    const chartElement = document.getElementById(chartId);
    if (chartElement) {
        const chart = Chart.getChart(chartElement);
        if (chart) {
            // 这里可以添加数据刷新逻辑
            chart.update('active');
        }
    }
};

// ===== 导出图表功能 =====
window.exportChart = function(chartId, format = 'png') {
    const chartElement = document.getElementById(chartId);
    if (chartElement) {
        const chart = Chart.getChart(chartElement);
        if (chart) {
            const url = chart.toBase64Image();
            const link = document.createElement('a');
            link.download = `${chartId}.${format}`;
            link.href = url;
            link.click();
        }
    }
};

// ===== 图表类型切换功能 =====
function initChartTypeSelectors() {
    const typeSelectors = document.querySelectorAll('.type-select');
    
    typeSelectors.forEach(selector => {
        selector.addEventListener('change', function() {
            const chartId = this.dataset.chart;
            const chartType = this.value;
            switchChartType(chartId, chartType, this);
        });
    });
}

function switchChartType(chartId, newType, selectorElement) {
    const chartElement = document.getElementById(chartId);
    if (!chartElement) return;
    
    const oldChart = Chart.getChart(chartId);
    if (oldChart) {
        oldChart.destroy();
    }
    
    const ctx = chartElement.getContext('2d');
    
    // 根据不同的图表ID和新类型创建对应的图表
    switch(chartId) {
        case 'pressureChart':
            createPressureChartType(ctx, newType);
            break;
        case 'trendChart':
            createTrendChartType(ctx, newType);
            break;
        case 'returnChart':
            createReturnChartType(ctx, newType);
            break;
        case 'trainingChart':
            createTrainingChartType(ctx, newType);
            break;
        case 'projectChart':
            createProjectChartType(ctx, newType);
            break;
        case 'ageGenderChart':
            createAgeGenderChartType(ctx, newType);
            break;
        case 'funnelChart':
            createFunnelChartType(ctx, newType);
            break;
        case 'budgetChart':
            createBudgetChartType(ctx, newType);
            break;
        case 'categoryChart':
            createCategoryChartType(ctx, newType);
            break;
        case 'timeChart':
            createTimeChartType(ctx, newType);
            break;
    }
    
    // 更新徽章显示
    const badge = selectorElement.closest('.header-controls').querySelector('.chart-badge');
    if (badge) {
        const option = selectorElement.options[selectorElement.selectedIndex];
        badge.textContent = option.textContent;
    }
}

// 图表1的不同类型实现
function createPressureChartType(ctx, type) {
    const data = chartData.pressureChart;
    
    if (type === 'bubble') {
        // 气泡图版本
        new Chart(ctx, {
            type: 'bubble',
            data: {
                datasets: [{
                    label: '气压强度',
                    data: data.pressureData.map(d => ({
                        x: d.x,
                        y: d.y,
                        r: Math.abs(d.v) * 15 + 5
                    })),
                    backgroundColor: data.pressureData.map(d => {
                        if (d.v < -1) return 'rgba(59, 130, 246, 0.6)';
                        if (d.v < 0) return 'rgba(147, 197, 253, 0.6)';
                        if (d.v < 1) return 'rgba(251, 191, 36, 0.6)';
                        return 'rgba(239, 68, 68, 0.6)';
                    })
                }]
            },
            options: getChartOptions('scatter')
        });
    } else if (type === 'heatmap') {
        // 热力图版本（使用散点图模拟）
        new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: '气压强度',
                    data: data.pressureData,
                    backgroundColor: data.pressureData.map(d => {
                        const intensity = (d.v + 2) / 4; // 归一化到0-1
                        return `rgba(99, 102, 241, ${intensity})`;
                    }),
                    pointRadius: 8,
                    pointHoverRadius: 10
                }]
            },
            options: getChartOptions('scatter')
        });
    } else {
        // 默认散点图
        createPressureChart();
    }
}

// 图表2的不同类型实现
function createTrendChartType(ctx, type) {
    const data = chartData.trendChart;
    
    if (type === 'scatter') {
        // 纯散点图
        new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [
                    {
                        label: '数据系列1',
                        data: data.scatterData1,
                        backgroundColor: 'rgba(99, 102, 241, 0.8)',
                        borderColor: 'rgba(99, 102, 241, 1)',
                        borderWidth: 2,
                        pointRadius: 6
                    },
                    {
                        label: '数据系列2',
                        data: data.scatterData2,
                        backgroundColor: 'rgba(236, 72, 153, 0.8)',
                        borderColor: 'rgba(236, 72, 153, 1)',
                        borderWidth: 2,
                        pointRadius: 6
                    }
                ]
            },
            options: getChartOptions('scatter')
        });
    } else if (type === 'area') {
        // 面积图
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: '数据系列1',
                        data: data.yValues1,
                        backgroundColor: 'rgba(99, 102, 241, 0.3)',
                        borderColor: 'rgba(99, 102, 241, 1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 3
                    },
                    {
                        label: '数据系列2',
                        data: data.yValues2,
                        backgroundColor: 'rgba(236, 72, 153, 0.3)',
                        borderColor: 'rgba(236, 72, 153, 1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 3
                    }
                ]
            },
            options: getChartOptions('line')
        });
    } else {
        // 默认折线+散点组合
        createTrendChart();
    }
}

// 图表3的不同类型实现
function createReturnChartType(ctx, type) {
    // 这里需要先存储图表3的数据
    if (!chartData.returnChart) {
        // 临时生成数据
        chartData.returnChart = {
            labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            returns: [1.2, -0.8, 2.1, 1.5, -1.9, 2.8, 0.7, -1.2, 1.8, 2.3]
        };
    }
    
    const data = chartData.returnChart;
    
    if (type === 'bar') {
        // 柱状图
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: '日收益率',
                    data: data.returns,
                    backgroundColor: data.returns.map(r => r >= 0 ? 'rgba(16, 185, 129, 0.8)' : 'rgba(239, 68, 68, 0.8)'),
                    borderColor: data.returns.map(r => r >= 0 ? 'rgba(16, 185, 129, 1)' : 'rgba(239, 68, 68, 1)'),
                    borderWidth: 2
                }]
            },
            options: getChartOptions('bar')
        });
    } else if (type === 'area') {
        // 面积图
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: '日收益率',
                    data: data.returns,
                    backgroundColor: 'rgba(16, 185, 129, 0.3)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3
                }]
            },
            options: getChartOptions('line')
        });
    } else {
        // 默认折线图
        createReturnChart();
    }
}

// 图表4的不同类型实现
function createTrainingChartType(ctx, type) {
    if (!chartData.trainingChart) {
        chartData.trainingChart = {
            labels: ['张三', '李四', '王五', '赵六', '孙七'],
            beforeScores: [55, 62, 71, 68, 73],
            afterScores: [78, 85, 88, 82, 90]
        };
    }
    
    const data = chartData.trainingChart;
    
    if (type === 'line') {
        // 折线图
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: '培训前',
                        data: data.beforeScores,
                        borderColor: 'rgba(59, 130, 246, 1)',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 3,
                        pointRadius: 6,
                        tension: 0.1
                    },
                    {
                        label: '培训后',
                        data: data.afterScores,
                        borderColor: 'rgba(16, 185, 129, 1)',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 3,
                        pointRadius: 6,
                        tension: 0.1
                    }
                ]
            },
            options: getChartOptions('line')
        });
    } else if (type === 'radar') {
        // 雷达图
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: '培训前',
                        data: data.beforeScores,
                        backgroundColor: 'rgba(59, 130, 246, 0.2)',
                        borderColor: 'rgba(59, 130, 246, 1)',
                        borderWidth: 2,
                        pointRadius: 4
                    },
                    {
                        label: '培训后',
                        data: data.afterScores,
                        backgroundColor: 'rgba(16, 185, 129, 0.2)',
                        borderColor: 'rgba(16, 185, 129, 1)',
                        borderWidth: 2,
                        pointRadius: 4
                    }
                ]
            },
            options: getChartOptions('radar')
        });
    } else {
        // 默认柱状图
        createTrainingChart();
    }
}

// 图表5的不同类型实现
function createProjectChartType(ctx, type) {
    if (!chartData.projectChart) {
        chartData.projectChart = {
            labels: ['市场调研', '产品设计', '原型开发', '内部测试', '正式发布'],
            durations: [20, 10, 15, 8, 2]
        };
    }
    
    const data = chartData.projectChart;
    
    if (type === 'verticalBar') {
        // 纵向柱状图
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: '耗时 (天)',
                    data: data.durations,
                    backgroundColor: [
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                    ],
                    borderColor: [
                        'rgba(139, 92, 246, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(59, 130, 246, 1)',
                        'rgba(16, 185, 129, 1)',
                        'rgba(239, 68, 68, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: getChartOptions('bar')
        });
    } else if (type === 'pie') {
        // 饼图
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.durations,
                    backgroundColor: [
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: getChartOptions('pie')
        });
    } else {
        // 默认横向柱状图
        createProjectChart();
    }
}

// 图表6的不同类型实现
function createAgeGenderChartType(ctx, type) {
    if (!chartData.ageGenderChart) {
        chartData.ageGenderChart = {
            labels: ['0-19岁', '20-29岁', '30-39岁', '40-49岁', '50+岁'],
            male: [-15, -35, -40, -25, -20],
            female: [12, 30, 38, 22, 18]
        };
    }
    
    const data = chartData.ageGenderChart;
    
    if (type === 'stackedBar') {
        // 堆叠柱状图
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: '男性',
                        data: data.male.map(Math.abs),
                        backgroundColor: 'rgba(59, 130, 246, 0.8)',
                        borderColor: 'rgba(59, 130, 246, 1)',
                        borderWidth: 2
                    },
                    {
                        label: '女性',
                        data: data.female,
                        backgroundColor: 'rgba(236, 72, 153, 0.8)',
                        borderColor: 'rgba(236, 72, 153, 1)',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    x: {
                        stacked: true,
                        grid: { display: false }
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '人数'
                        }
                    }
                }
            }
        });
    } else if (type === 'line') {
        // 折线图
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: '男性',
                        data: data.male.map(Math.abs),
                        borderColor: 'rgba(59, 130, 246, 1)',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 3,
                        pointRadius: 6,
                        tension: 0.1
                    },
                    {
                        label: '女性',
                        data: data.female,
                        borderColor: 'rgba(236, 72, 153, 1)',
                        backgroundColor: 'rgba(236, 72, 153, 0.1)',
                        borderWidth: 3,
                        pointRadius: 6,
                        tension: 0.1
                    }
                ]
            },
            options: getChartOptions('line')
        });
    } else {
        // 默认分组柱状图
        createAgeGenderChart();
    }
}

// 图表7的不同类型实现
function createFunnelChartType(ctx, type) {
    if (!chartData.funnelChart) {
        chartData.funnelChart = {
            labels: ['潜在客户', '初步沟通', '方案演示', '商务谈判', '赢单'],
            counts: [1000, 500, 200, 100, 40]
        };
    }
    
    const data = chartData.funnelChart;
    
    if (type === 'line') {
        // 折线图
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: '客户数量',
                    data: data.counts,
                    borderColor: 'rgba(99, 102, 241, 1)',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: getChartOptions('line')
        });
    } else if (type === 'pie') {
        // 饼图
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.counts,
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(236, 72, 153, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(16, 185, 129, 0.8)'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: getChartOptions('pie')
        });
    } else {
        // 默认柱状图
        createFunnelChart();
    }
}

// 图表8的不同类型实现
function createBudgetChartType(ctx, type) {
    if (!chartData.budgetChart) {
        chartData.budgetChart = {
            labels: ['工资', '奖金', '储蓄', '房租', '交通', '餐饮'],
            amounts: [8000, 3000, 2000, 5000, 1500, 9000]
        };
    }
    
    const data = chartData.budgetChart;
    
    if (type === 'pie') {
        // 饼图
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.amounts,
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(236, 72, 153, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(59, 130, 246, 0.8)'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: getChartOptions('pie')
        });
    } else if (type === 'bar') {
        // 柱状图
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: '金额',
                    data: data.amounts,
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(236, 72, 153, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(59, 130, 246, 0.8)'
                    ],
                    borderColor: [
                        'rgba(99, 102, 241, 1)',
                        'rgba(139, 92, 246, 1)',
                        'rgba(236, 72, 153, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(16, 185, 129, 1)',
                        'rgba(59, 130, 246, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: getChartOptions('bar')
        });
    } else {
        // 默认环形图
        createBudgetChart();
    }
}

// 图表9的不同类型实现
function createCategoryChartType(ctx, type) {
    if (!chartData.categoryChart) {
        chartData.categoryChart = {
            labels: ['A', 'B', 'C', 'D', 'E', 'F'],
            values: [95, 75, 115, 60, 88, 42]
        };
    }
    
    const data = chartData.categoryChart;
    
    if (type === 'line') {
        // 折线图
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: '数值',
                    data: data.values,
                    borderColor: 'rgba(99, 102, 241, 1)',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    tension: 0.1
                }]
            },
            options: getChartOptions('line')
        });
    } else if (type === 'radar') {
        // 雷达图
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: '数值',
                    data: data.values,
                    backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    borderColor: 'rgba(99, 102, 241, 1)',
                    borderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: getChartOptions('radar')
        });
    } else {
        // 默认柱状图
        createCategoryChart();
    }
}

// 图表10的不同类型实现
function createTimeChartType(ctx, type) {
    if (!chartData.timeChart) {
        chartData.timeChart = {
            labels: ['社团活动', '兼职', '自习', '娱乐'],
            percentages: [20, 30, 35, 15]
        };
    }
    
    const data = chartData.timeChart;
    
    if (type === 'pie') {
        // 饼图
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.percentages,
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(236, 72, 153, 0.8)',
                        'rgba(245, 158, 11, 0.8)'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: getChartOptions('pie')
        });
    } else if (type === 'bar') {
        // 柱状图
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: '时间占比 (%)',
                    data: data.percentages,
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(236, 72, 153, 0.8)',
                        'rgba(245, 158, 11, 0.8)'
                    ],
                    borderColor: [
                        'rgba(99, 102, 241, 1)',
                        'rgba(139, 92, 246, 1)',
                        'rgba(236, 72, 153, 1)',
                        'rgba(245, 158, 11, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: getChartOptions('bar')
        });
    } else {
        // 默认雷达图
        createTimeChart();
    }
}

// 获取基础图表选项配置
function getChartOptions(type) {
    const baseOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'top'
            }
        },
        animation: {
            duration: 1000,
            easing: 'easeInOutQuart'
        }
    };
    
    switch(type) {
        case 'scatter':
            return {
                ...baseOptions,
                scales: {
                    x: {
                        title: { display: true, text: 'X 轴' },
                        grid: { color: 'rgba(0, 0, 0, 0.1)' }
                    },
                    y: {
                        title: { display: true, text: 'Y 轴' },
                        grid: { color: 'rgba(0, 0, 0, 0.1)' }
                    }
                }
            };
        case 'line':
            return {
                ...baseOptions,
                scales: {
                    x: {
                        title: { display: true, text: 'X 轴' },
                        grid: { color: 'rgba(0, 0, 0, 0.1)' }
                    },
                    y: {
                        title: { display: true, text: 'Y 轴' },
                        grid: { color: 'rgba(0, 0, 0, 0.1)' }
                    }
                }
            };
        case 'bar':
            return {
                ...baseOptions,
                scales: {
                    x: {
                        grid: { display: false }
                    },
                    y: {
                        title: { display: true, text: '数值' },
                        grid: { color: 'rgba(0, 0, 0, 0.1)' }
                    }
                }
            };
        case 'radar':
            return {
                ...baseOptions,
                scales: {
                    r: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0, 0, 0, 0.1)' }
                    }
                }
            };
        case 'pie':
        case 'doughnut':
            return {
                ...baseOptions,
                plugins: {
                    ...baseOptions.plugins,
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.raw / total) * 100).toFixed(1);
                                return `${context.label}: ${context.raw} (${percentage}%)`;
                            }
                        }
                    }
                }
            };
        default:
            return baseOptions;
    }
}