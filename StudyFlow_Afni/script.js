// StudyFlow - Enhanced JavaScript with Course and Task Management
document.addEventListener('DOMContentLoaded', function(){
    // Loading screen
    const loading = document.getElementById('loadingScreen');
    setTimeout(() => { 
        if(loading){ 
            loading.style.opacity = '0';
            loading.style.visibility = 'hidden';
            setTimeout(() => {
                loading.style.display = 'none';
            }, 500);
        } 
    }, 1200);

    // Data Storage
    let courses = JSON.parse(localStorage.getItem('studyflow_courses')) || [
        {
            id: 1,
            name: 'Kewirausahaan Digital',
            code: 'TI501',
            credit: 3,
            lecturer: 'Dr. Ahmad Fauzi',
            schedule: 'Senin 08.00-10.00',
            color: '#ff6b9d',
            progress: 65
        },
        {
            id: 2,
            name: 'Pengembangan Karir',
            code: 'TI502',
            credit: 2,
            lecturer: 'Prof. Siti Rahayu',
            schedule: 'Selasa 10.00-12.00',
            color: '#ffa502',
            progress: 40
        },
        {
            id: 3,
            name: 'Pemrograman Web',
            code: 'TI503',
            credit: 4,
            lecturer: 'Dr. Budi Santoso',
            schedule: 'Rabu 13.00-15.00',
            color: '#2ed573',
            progress: 80
        }
    ];

    let tasks = JSON.parse(localStorage.getItem('studyflow_tasks')) || [
        {
            id: 1,
            title: 'Membuat Proposal Tugas Akhir',
            courseId: 1,
            deadline: '2025-11-01T23:59',
            priority: 'high',
            description: 'Membuat proposal TA tentang sistem manajemen tugas kuliah',
            completed: false
        },
        {
            id: 2,
            title: 'Presentasi Pengembangan Karir',
            courseId: 2,
            deadline: '2025-10-25T14:00',
            priority: 'medium',
            description: 'Presentasi tentang rencana pengembangan karir 5 tahun ke depan',
            completed: false
        },
        {
            id: 3,
            title: 'Website E-commerce',
            courseId: 3,
            deadline: '2025-10-20T23:59',
            priority: 'high',
            description: 'Membuat website e-commerce dengan React.js dan Node.js',
            completed: true
        }
    ];

    // Save data to localStorage
    function saveData() {
        localStorage.setItem('studyflow_courses', JSON.stringify(courses));
        localStorage.setItem('studyflow_tasks', JSON.stringify(tasks));
    }

    // Notification System
    function showNotification(title, message, type = 'info') {
        const container = document.getElementById('notificationContainer');
        const notification = document.createElement('div');
        notification.className = 'notification';
        
        const icons = {
            info: 'fas fa-info-circle',
            success: 'fas fa-check-circle',
            warning: 'fas fa-exclamation-triangle',
            error: 'fas fa-exclamation-circle'
        };
        
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="${icons[type] || icons.info}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${title}</div>
                <div class="notification-message">${message}</div>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        container.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            closeNotification(notification);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                closeNotification(notification);
            }
        }, 5000);
    }
    
    function closeNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if(mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            const isVisible = navMenu.style.display === 'flex';
            navMenu.style.display = isVisible ? 'none' : 'flex';
            mobileMenuToggle.innerHTML = isVisible ? 
                '<i class="fas fa-bars"></i>' : '<i class="fas fa-times"></i>';
                
            if (!isVisible) {
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.right = '0';
                navMenu.style.background = 'rgba(255, 255, 255, 0.98)';
                navMenu.style.backdropFilter = 'blur(10px)';
                navMenu.style.padding = '20px';
                navMenu.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            } else {
                navMenu.style = '';
            }
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                if(window.innerWidth <= 768) {
                    navMenu.style.display = 'none';
                    navMenu.style = '';
                    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a.nav-link').forEach(a => {
        a.addEventListener('click', function(e){
            const href = this.getAttribute('href');
            if(href && href.startsWith('#')){
                e.preventDefault();
                const target = document.querySelector(href);
                if(target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Back to top button
    const backBtn = document.getElementById('back-to-top');
    if(backBtn){
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backBtn.style.opacity = '1';
                backBtn.style.visibility = 'visible';
            } else {
                backBtn.style.opacity = '0';
                backBtn.style.visibility = 'hidden';
            }
        });
        
        backBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Animate stats counter
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const suffix = stat.textContent.replace(/\d+/g, '');
        let current = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current) + suffix;
                setTimeout(updateCounter, 30);
            } else {
                stat.textContent = target + suffix;
            }
        };
        
        // Start counter when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(stat);
    });

    // IntersectionObserver for simple fade-in
    const io = new IntersectionObserver((entries) => {
        entries.forEach(ent => {
            if(ent.isIntersecting) {
                ent.target.classList.add('show');
                
                // Add staggered animation for cards in grid
                if(ent.target.parentElement.classList.contains('features-grid') || 
                   ent.target.parentElement.classList.contains('courses-grid') ||
                   ent.target.parentElement.classList.contains('testimonials-grid') ||
                   ent.target.parentElement.classList.contains('tasks-grid')) {
                    const index = Array.from(ent.target.parentElement.children).indexOf(ent.target);
                    ent.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, {threshold: 0.15});
    
    document.querySelectorAll('.card-anim').forEach(el => io.observe(el));

    // Login modal functionality
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const demoLoginBtn = document.getElementById('demoLoginBtn');
    const loginForm = document.getElementById('loginForm');
    const getStartedBtn = document.getElementById('getStartedBtn');
    const registerBtn = document.getElementById('registerBtn');
    const ctaRegisterBtn = document.getElementById('ctaRegisterBtn');

    // Open login modal
    function openLoginModal() {
        if(loginModal) {
            loginModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    // Close login modal
    function closeLoginModalFunc() {
        if(loginModal) {
            loginModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    // Event listeners for login modal
    if(loginBtn) loginBtn.addEventListener('click', openLoginModal);
    if(getStartedBtn) getStartedBtn.addEventListener('click', openLoginModal);
    if(registerBtn) registerBtn.addEventListener('click', openLoginModal);
    if(ctaRegisterBtn) ctaRegisterBtn.addEventListener('click', openLoginModal);
    
    if(closeLoginModal) closeLoginModal.addEventListener('click', closeLoginModalFunc);
    
    // Close modal when clicking outside content
    if(loginModal) loginModal.addEventListener('click', (e) => { 
        if(e.target === loginModal) closeLoginModalFunc(); 
    });

    // Demo login
    if(demoLoginBtn) {
        demoLoginBtn.addEventListener('click', function() {
            document.getElementById('username').value = 'Nur Afni Chollifah';
            document.getElementById('nim').value = '2331740004';
            
            // Show success notification
            showNotification('Login Berhasil', 'Selamat datang Nur Afni Chollifah!', 'success');
            
            // Close modal after delay
            setTimeout(() => {
                closeLoginModalFunc();
            }, 1500);
        });
    }

    // Login form submission
    if(loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value.trim();
            const nim = document.getElementById('nim').value.trim();
            
            if(!username || !nim) {
                showNotification('Error', 'Harap isi nama lengkap dan NIM!', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Berhasil Masuk!';
                
                // Show success notification
                showNotification('Login Berhasil', `Selamat datang ${username}!`, 'success');
                
                setTimeout(() => {
                    closeLoginModalFunc();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 1000);
            }, 1500);
        });
    }

    // Course Management
    const addCourseBtn = document.getElementById('addCourseBtn');
    const addCourseModal = document.getElementById('addCourseModal');
    const closeCourseModal = document.getElementById('closeCourseModal');
    const cancelCourseBtn = document.getElementById('cancelCourseBtn');
    const addCourseForm = document.getElementById('addCourseForm');
    const coursesGrid = document.getElementById('coursesGrid');
    const colorPreview = document.getElementById('colorPreview');
    const courseColorInput = document.getElementById('courseColor');

    // Update color preview
    if(courseColorInput && colorPreview) {
        courseColorInput.addEventListener('input', function() {
            colorPreview.style.backgroundColor = this.value;
        });
        // Set initial color
        colorPreview.style.backgroundColor = courseColorInput.value;
    }

    // Open add course modal
    if(addCourseBtn) {
        addCourseBtn.addEventListener('click', function() {
            if(addCourseModal) {
                addCourseModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // Close add course modal
    function closeCourseModalFunc() {
        if(addCourseModal) {
            addCourseModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            addCourseForm.reset();
            colorPreview.style.backgroundColor = courseColorInput.value;
        }
    }

    if(closeCourseModal) closeCourseModal.addEventListener('click', closeCourseModalFunc);
    if(cancelCourseBtn) cancelCourseBtn.addEventListener('click', closeCourseModalFunc);
    
    if(addCourseModal) {
        addCourseModal.addEventListener('click', (e) => { 
            if(e.target === addCourseModal) closeCourseModalFunc(); 
        });
    }

    // Add course form submission
    if(addCourseForm) {
        addCourseForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const courseData = {
                id: Date.now(),
                name: document.getElementById('courseName').value.trim(),
                code: document.getElementById('courseCode').value.trim(),
                credit: parseInt(document.getElementById('courseCredit').value),
                lecturer: document.getElementById('courseLecturer').value.trim(),
                schedule: document.getElementById('courseSchedule').value.trim(),
                color: document.getElementById('courseColor').value,
                progress: 0
            };
            
            courses.unshift(courseData);
            saveData();
            renderCourses();
            closeCourseModalFunc();
            showNotification('Berhasil', `Mata kuliah ${courseData.name} berhasil ditambahkan`, 'success');
        });
    }

    // Render courses
    function renderCourses() {
        if(!coursesGrid) return;
        
        if(courses.length === 0) {
            coursesGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-book-open"></i>
                    <h3>Belum ada mata kuliah</h3>
                    <p>Tambahkan mata kuliah pertama Anda untuk memulai</p>
                    <button class="btn btn-primary" id="addFirstCourseBtn">
                        <i class="fas fa-plus"></i> Tambah Mata Kuliah Pertama
                    </button>
                </div>
            `;
            
            const addFirstCourseBtn = document.getElementById('addFirstCourseBtn');
            if(addFirstCourseBtn) {
                addFirstCourseBtn.addEventListener('click', () => {
                    if(addCourseModal) {
                        addCourseModal.style.display = 'flex';
                        document.body.style.overflow = 'hidden';
                    }
                });
            }
            return;
        }
        
        coursesGrid.innerHTML = courses.map(course => `
            <div class="course-card card-anim" data-course-id="${course.id}">
                <div class="course-header">
                    <div class="course-icon" style="color: ${course.color}">📚</div>
                    <div class="course-info">
                        <h3>${course.name}</h3>
                        <span class="course-code">${course.code}</span>
                    </div>
                </div>
                <div class="course-meta">
                    <span><i class="fas fa-user-graduate"></i> ${course.lecturer}</span>
                    <span><i class="fas fa-clock"></i> ${course.schedule}</span>
                    <span><i class="fas fa-weight-hanging"></i> ${course.credit} SKS</span>
                </div>
                <p>Mata kuliah tentang ${course.name.toLowerCase()} dengan berbagai materi yang menarik.</p>
                <div class="course-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${course.progress}%"></div>
                    </div>
                    <span>${course.progress}% selesai</span>
                </div>
                <div class="course-actions">
                    <button class="btn btn-outline edit-course-btn" data-id="${course.id}">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-primary view-course-btn" data-id="${course.id}">
                        <i class="fas fa-eye"></i> Lihat
                    </button>
                </div>
            </div>
        `).join('');
        
        // Add event listeners to course buttons
        document.querySelectorAll('.edit-course-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const courseId = parseInt(this.getAttribute('data-id'));
                showNotification('Fitur Edit', 'Fitur edit mata kuliah akan segera hadir!', 'info');
            });
        });
        
        document.querySelectorAll('.view-course-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const courseId = parseInt(this.getAttribute('data-id'));
                const course = courses.find(c => c.id === courseId);
                if(course) {
                    showNotification(course.name, `Membuka detail mata kuliah ${course.name}`, 'info');
                }
            });
        });
        
        // Update course options in task form
        updateCourseOptions();
    }

    // Task Management
    const addTaskBtn = document.getElementById('addTaskBtn');
    const addTaskModal = document.getElementById('addTaskModal');
    const closeTaskModal = document.getElementById('closeTaskModal');
    const cancelTaskBtn = document.getElementById('cancelTaskBtn');
    const addTaskForm = document.getElementById('addTaskForm');
    const tasksGrid = document.getElementById('tasksGrid');
    const taskCourseSelect = document.getElementById('taskCourse');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Update course options in task form
    function updateCourseOptions() {
        if(!taskCourseSelect) return;
        
        taskCourseSelect.innerHTML = '<option value="">Pilih Mata Kuliah</option>' +
            courses.map(course => 
                `<option value="${course.id}">${course.code} - ${course.name}</option>`
            ).join('');
    }

    // Open add task modal
    if(addTaskBtn) {
        addTaskBtn.addEventListener('click', function() {
            if(addTaskModal) {
                addTaskModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
                
                // Set minimum date to today
                const today = new Date();
                const tomorrow = new Date(today);
                tomorrow.setDate(tomorrow.getDate() + 1);
                document.getElementById('taskDeadline').min = tomorrow.toISOString().slice(0, 16);
            }
        });
    }

    // Close add task modal
    function closeTaskModalFunc() {
        if(addTaskModal) {
            addTaskModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            addTaskForm.reset();
        }
    }

    if(closeTaskModal) closeTaskModal.addEventListener('click', closeTaskModalFunc);
    if(cancelTaskBtn) cancelTaskBtn.addEventListener('click', closeTaskModalFunc);
    
    if(addTaskModal) {
        addTaskModal.addEventListener('click', (e) => { 
            if(e.target === addTaskModal) closeTaskModalFunc(); 
        });
    }

    // Add task form submission
    if(addTaskForm) {
        addTaskForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const taskData = {
                id: Date.now(),
                title: document.getElementById('taskTitle').value.trim(),
                courseId: parseInt(document.getElementById('taskCourse').value),
                deadline: document.getElementById('taskDeadline').value,
                priority: document.getElementById('taskPriority').value,
                description: document.getElementById('taskDescription').value.trim(),
                completed: false
            };
            
            tasks.unshift(taskData);
            saveData();
            renderTasks();
            closeTaskModalFunc();
            showNotification('Berhasil', `Tugas "${taskData.title}" berhasil ditambahkan`, 'success');
        });
    }

    // Render tasks with filtering
    function renderTasks(filter = 'all') {
        if(!tasksGrid) return;
        
        let filteredTasks = tasks;
        
        if(filter === 'pending') {
            filteredTasks = tasks.filter(task => !task.completed);
        } else if(filter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        }
        
        if(filteredTasks.length === 0) {
            tasksGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-tasks"></i>
                    <h3>Belum ada tugas</h3>
                    <p>Tambahkan tugas pertama Anda untuk memulai</p>
                    <button class="btn btn-primary" id="addFirstTaskBtn">
                        <i class="fas fa-plus"></i> Tambah Tugas Pertama
                    </button>
                </div>
            `;
            
            const addFirstTaskBtn = document.getElementById('addFirstTaskBtn');
            if(addFirstTaskBtn) {
                addFirstTaskBtn.addEventListener('click', () => {
                    if(addTaskModal) {
                        addTaskModal.style.display = 'flex';
                        document.body.style.overflow = 'hidden';
                    }
                });
            }
            return;
        }
        
        tasksGrid.innerHTML = filteredTasks.map(task => {
            const course = courses.find(c => c.id === task.courseId);
            const deadline = new Date(task.deadline);
            const now = new Date();
            const timeDiff = deadline - now;
            const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
            
            let deadlineText = '';
            if(daysLeft < 0) {
                deadlineText = `Terlambat ${Math.abs(daysLeft)} hari`;
            } else if(daysLeft === 0) {
                deadlineText = 'Deadline hari ini';
            } else if(daysLeft === 1) {
                deadlineText = 'Besok deadline';
            } else {
                deadlineText = `${daysLeft} hari lagi`;
            }
            
            return `
                <div class="task-card card-anim priority-${task.priority} ${task.completed ? 'completed' : ''}" data-task-id="${task.id}">
                    <div class="task-header">
                        <div>
                            <div class="task-title">${task.title}</div>
                            <div class="task-course">${course ? course.name : 'Mata Kuliah Tidak Ditemukan'}</div>
                        </div>
                        <div class="task-priority ${task.priority}">${task.priority === 'high' ? 'Tinggi' : task.priority === 'medium' ? 'Sedang' : 'Rendah'}</div>
                    </div>
                    <div class="task-deadline">
                        <i class="fas fa-calendar-alt"></i>
                        <span>${deadlineText} • ${deadline.toLocaleDateString('id-ID')}</span>
                    </div>
                    ${task.description ? `<div class="task-description">${task.description}</div>` : ''}
                    <div class="task-actions">
                        <button class="btn btn-sm ${task.completed ? 'btn-outline' : 'btn-primary'} toggle-task-btn" data-id="${task.id}">
                            <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i> ${task.completed ? 'Buka' : 'Selesai'}
                        </button>
                        <button class="btn btn-sm btn-outline edit-task-btn" data-id="${task.id}">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-sm btn-outline delete-task-btn" data-id="${task.id}">
                            <i class="fas fa-trash"></i> Hapus
                        </button>
                    </div>
                </div>
            `;
        }).join('');
        
        // Add event listeners to task buttons
        document.querySelectorAll('.toggle-task-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const taskId = parseInt(this.getAttribute('data-id'));
                const task = tasks.find(t => t.id === taskId);
                if(task) {
                    task.completed = !task.completed;
                    saveData();
                    renderTasks(document.querySelector('.filter-btn.active').getAttribute('data-filter'));
                    showNotification(
                        task.completed ? 'Tugas Selesai' : 'Tugas Dibuka Kembali',
                        `Tugas "${task.title}" ${task.completed ? 'telah diselesaikan' : 'dibuka kembali'}`,
                        task.completed ? 'success' : 'info'
                    );
                }
            });
        });
        
        document.querySelectorAll('.edit-task-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const taskId = parseInt(this.getAttribute('data-id'));
                showNotification('Fitur Edit', 'Fitur edit tugas akan segera hadir!', 'info');
            });
        });
        
        document.querySelectorAll('.delete-task-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const taskId = parseInt(this.getAttribute('data-id'));
                const task = tasks.find(t => t.id === taskId);
                if(task && confirm(`Apakah Anda yakin ingin menghapus tugas "${task.title}"?`)) {
                    tasks = tasks.filter(t => t.id !== taskId);
                    saveData();
                    renderTasks(document.querySelector('.filter-btn.active').getAttribute('data-filter'));
                    showNotification('Tugas Dihapus', `Tugas "${task.title}" telah dihapus`, 'info');
                }
            });
        });
    }

    // Task filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Render tasks with selected filter
            const filter = this.getAttribute('data-filter');
            renderTasks(filter);
        });
    });

    // Schedule Calendar
    const calendarGrid = document.getElementById('calendarGrid');
    const prevWeekBtn = document.getElementById('prevWeek');
    const nextWeekBtn = document.getElementById('nextWeek');
    const currentWeekEl = document.getElementById('currentWeek');

    let currentDate = new Date();

    function renderCalendar() {
        if(!calendarGrid) return;
        
        // Get start of week (Monday)
        const startOfWeek = new Date(currentDate);
        const day = startOfWeek.getDay();
        const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
        startOfWeek.setDate(diff);
        
        // Update current week text
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(endOfWeek.getDate() + 6);
        
        currentWeekEl.textContent = `${startOfWeek.toLocaleDateString('id-ID', { day: 'numeric', month: 'long' })} - ${endOfWeek.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`;
        
        // Generate calendar days
        const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
        let calendarHTML = '';
        
        for(let i = 0; i < 7; i++) {
            const currentDay = new Date(startOfWeek);
            currentDay.setDate(startOfWeek.getDate() + i);
            
            const dayNumber = currentDay.getDate();
            const isToday = currentDay.toDateString() === new Date().toDateString();
            
            // Get events for this day
            const dayEvents = [];
            
            // Add course schedules
            courses.forEach(course => {
                if(course.schedule.includes(days[i])) {
                    dayEvents.push({
                        type: 'course',
                        title: course.code,
                        time: course.schedule.split(' ')[1] || '',
                        color: course.color
                    });
                }
            });
            
            // Add tasks with deadlines on this day
            tasks.filter(task => !task.completed).forEach(task => {
                const taskDate = new Date(task.deadline);
                if(taskDate.toDateString() === currentDay.toDateString()) {
                    const course = courses.find(c => c.id === task.courseId);
                    dayEvents.push({
                        type: 'task',
                        title: task.title,
                        time: 'Deadline',
                        priority: task.priority
                    });
                }
            });
            
            calendarHTML += `
                <div class="calendar-day ${isToday ? 'today' : ''}">
                    <div class="calendar-day-header">${days[i]}</div>
                    <div class="calendar-day-number">${dayNumber}</div>
                    ${dayEvents.map(event => `
                        <div class="calendar-event ${event.type}" style="border-left-color: ${event.color || ''}">
                            <strong>${event.title}</strong>
                            <div>${event.time}</div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        calendarGrid.innerHTML = calendarHTML;
    }

    // Calendar navigation
    if(prevWeekBtn) {
        prevWeekBtn.addEventListener('click', function() {
            currentDate.setDate(currentDate.getDate() - 7);
            renderCalendar();
        });
    }
    
    if(nextWeekBtn) {
        nextWeekBtn.addEventListener('click', function() {
            currentDate.setDate(currentDate.getDate() + 7);
            renderCalendar();
        });
    }

    // Watch demo button
    const watchDemoBtn = document.getElementById('watchDemoBtn');
    if(watchDemoBtn) {
        watchDemoBtn.addEventListener('click', function() {
            showNotification('Demo Video', 'Fitur demo video akan segera hadir!', 'info');
        });
    }

    // Make all buttons interactive with ripple effect
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple element
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });

    // Add CSS for ripple effect
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
        }
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Feature card interactions
    document.querySelectorAll('.feature-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const featureCard = this.closest('.feature-card');
            const featureTitle = featureCard.querySelector('h3').textContent;
            
            showNotification('Fitur Detail', `Menampilkan detail fitur ${featureTitle}`, 'info');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.pageYOffset > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'var(--shadow)';
        }
    });

    // Add hover effects to all interactive elements
    document.querySelectorAll('a, button, .course-card, .feature-card, .testimonial-card, .task-card').forEach(element => {
        element.style.cursor = 'pointer';
    });

    // Initialize data and render
    renderCourses();
    renderTasks();
    renderCalendar();
    updateCourseOptions();

    // Test notifications on load
    setTimeout(() => {
        showNotification('Selamat Datang', 'Selamat datang di StudyFlow! Mulai kelola jadwal dan tugas Anda.', 'success');
    }, 1500);

    console.log('StudyFlow initialized successfully!');
});