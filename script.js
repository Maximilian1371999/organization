// Мобильное меню
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Плавная прокрутка
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                navMenu.classList.remove('active');

                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Фильтрация портфолио
        const filterBtns = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-item');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Убрать активный класс у всех кнопок
                filterBtns.forEach(btn => btn.classList.remove('active'));
                // Добавить активный класс текущей кнопке
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });

        // Обработка формы
        const bookingForm = document.getElementById('bookingForm');

        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Здесь будет отправка данных
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                eventType: document.getElementById('event').value,
                message: document.getElementById('message').value
            };

            console.log('Форма отправлена:', formData);
            alert('Ваша заявка отправлена! Мы свяжемся с вами в ближайшее время.');
            bookingForm.reset();
        });