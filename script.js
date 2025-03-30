// Языковые переводы
const translations = {
    ru: {
      nav_problem: "Проблема",
      nav_solution: "Решение",
      nav_benefits: "Преимущества",
      nav_video: "Видео",
      nav_contact: "Контакты",
      nav_about: "Обо мне",
      demo_btn: "Демо",
      
      problem_title: "Проблема",
      problem_card1_title: "Кандидаты не умеют проходить интервью",
      problem_card1_text: "Отсутствие навыков и подготовки приводит к неудачам в собеседованиях",
      problem_card2_title: "EdTech тратит ресурсы",
      problem_card2_text: "Необходимость интенсивного вовлечения экспертов в процесс на каждом собеседовании",
      problem_card3_title: "Компании не успевают оценить soft skills",
      problem_card3_text: "Сложности с точной оценкой soft skills кандидатов при ограниченном времени",
      
      solution_title: "Решение",
      solution_card1_title: "AI + GPT-4",
      solution_card1_text: "Продвинутые алгоритмы для реалистичного интервью и оценки ответов",
      solution_card2_title: "Готовая платформа",
      solution_card2_text: "Полный пакет сервисов и White Label решение под ваш бренд. FastAPI + React",
      solution_card3_title: "Быстрая интеграция",
      solution_card3_text: "Запуск в течение 1-2 недель с полной поддержкой",
      
      benefits_title: "Почему это важно",
      benefits_card1_title: "Масштабируемость",
      benefits_card1_text: "Неограниченное количество интервью без увеличения затрат",
      benefits_card2_title: "Рост метрик",
      benefits_card2_text: "Повышение качества и эффективности подбора кандидатов",
      benefits_card3_title: "Готовый продукт",
      benefits_card3_text: "Быстрое внедрение без дополнительных разработок",
      
      video_title: "Видеообзор",
      
      contact_title: "Запросите Демо",
      contact_text: "Готовы начать? Запросите демо или задайте вопросы",
      name_placeholder: "Имя",
      email_placeholder: "Email",
      question_placeholder: "Ваш вопрос",
      submit_btn: "Запросить демо"
    },
    en: {
      nav_problem: "Problem",
      nav_solution: "Solution",
      nav_benefits: "Benefits",
      nav_video: "Video",
      nav_contact: "Contact",
      nav_about: "About me",
      demo_btn: "Demo",
      
      problem_title: "Problem",
      problem_card1_title: "Candidates lack interview skills",
      problem_card1_text: "Lack of skills and preparation leads to failures in interviews",
      problem_card2_title: "EdTech wastes resources",
      problem_card2_text: "Need for intensive expert involvement in the process at each interview",
      problem_card3_title: "Companies struggle to assess soft skills",
      problem_card3_text: "Difficulties with accurate assessment of candidates' soft skills with limited time",
      
      solution_title: "Solution",
      solution_card1_title: "AI + GPT-4",
      solution_card1_text: "Advanced algorithms for realistic interviews and response evaluation",
      solution_card2_title: "Ready-made platform",
      solution_card2_text: "Complete service package and White Label solution for your brand",
      solution_card3_title: "Fast integration",
      solution_card3_text: "Launch within 1-2 weeks with full support",
      
      benefits_title: "Why It Matters",
      benefits_card1_title: "Scalability",
      benefits_card1_text: "Unlimited number of interviews without increasing costs",
      benefits_card2_title: "Metrics Growth",
      benefits_card2_text: "Improving the quality and efficiency of candidate selection",
      benefits_card3_title: "Ready Product",
      benefits_card3_text: "Quick implementation without additional development",
      
      video_title: "Video Overview",
      
      contact_title: "Request a Demo",
      contact_text: "Ready to start? Request a demo or ask questions",
      name_placeholder: "Name",
      email_placeholder: "Email",
      question_placeholder: "Your question",
      submit_btn: "Request demo"
    }
  };
  
  // Текущий язык
  let currentLang = 'ru';
  
  // Функция для изменения языка
  function changeLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    
    // Обновляем все элементы с data-key
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(element => {
      const key = element.getAttribute('data-key');
      if (translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });
    
    // Обновляем плейсхолдеры
    const placeholderElements = document.querySelectorAll('[data-placeholder-key]');
    placeholderElements.forEach(element => {
      const key = element.getAttribute('data-placeholder-key');
      if (translations[lang][key]) {
        element.placeholder = translations[lang][key];
      }
    });
    
    // Обновляем кнопки переключения языка
    document.getElementById('ru-lang').classList.toggle('active', lang === 'ru');
    document.getElementById('en-lang').classList.toggle('active', lang === 'en');
  }
  
  // IntersectionObserver для анимации секций
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollTopBtn = document.getElementById('scrollTop');
  const footer = document.querySelector("footer");
  
  // Анимация при прокрутке
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Обновление активной ссылки в навигации
        navLinks.forEach(link => {
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { threshold: 0.2 });
  
  sections.forEach(section => {
    observer.observe(section);
  });
  
  // Плавная прокрутка для навигационных ссылок
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (link.href.includes( 'about')){
        window.location.href = link.href;
      }
      
      window.scrollTo({
        top: targetSection.offsetTop - 80,
        behavior: 'smooth'
      });
      
      // Закрытие мобильного меню, если оно открыто
      document.getElementById('navbar').classList.remove('active');
    });
  });
  
  // Кнопка прокрутки наверх
  window.addEventListener("scroll", () => {
    // Показать кнопку, если прокрутка > 300px
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  
    // Проверка: если футер на экране — приподнять кнопку
    const footerTop = footer.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    const offset = 10;
    if (footerTop < windowHeight) {
      const overlap = windowHeight - footerTop + offset;
      scrollTopBtn.style.bottom = `${overlap}px`;
    } else {
      scrollTopBtn.style.bottom = offset + "px";
    }
  });
  
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
  
  // Кнопка мобильного меню
  document.querySelector('.menu-btn').addEventListener('click', () => {
    document.getElementById('navbar').classList.toggle('active');
  });
  
  // Контейнер видео
  const videoContainer = document.querySelector('.video-container');
  videoContainer.addEventListener('click', () => {
    videoContainer.innerHTML = `
      <iframe width="100%" height="100%" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&modestbranding=1" 
      title="AI Interview Assistant Demo" frameborder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
      allowfullscreen></iframe>
    `;
  });
  
  // Обработчики переключения языка
  document.getElementById('ru-lang').addEventListener('click', () => {
    changeLanguage('ru');
  });
  
  document.getElementById('en-lang').addEventListener('click', () => {
    changeLanguage('en');
  });
  
  // Обработчик отправки формы
  // Обработчик отправки формы
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Получаем значения полей
  const form = e.target;
  const nameInput = form.querySelector('input[data-placeholder-key="name_placeholder"]');
  const emailInput = form.querySelector('input[data-placeholder-key="email_placeholder"]');
  const questionTextarea = form.querySelector('textarea[data-placeholder-key="question_placeholder"]');
  
  // Валидация
  let isValid = true;
  
  // Проверяем имя
  if (!nameInput.value.trim()) {
    nameInput.classList.add('error');
    isValid = false;
  } else {
    nameInput.classList.remove('error');
  }
  
  // Проверяем email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
    emailInput.classList.add('error');
    isValid = false;
  } else {
    emailInput.classList.remove('error');
  }
  
  if (isValid) {
    const formData = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
    };
    
    // Отправка данных на сервер
    fetch('https://87.121.221.58:8001/notify/demo-request', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      // Успешная отправка
      alert(translations[currentLang].submit_btn + ' ' + (currentLang === 'ru' ? 'отправлено!' : 'submitted!'));
      form.reset();
    })
    .catch(error => {
      // Обработка ошибки
      console.error('There was a problem with the fetch operation:', error);
      alert(currentLang === 'ru' ? 'Ошибка при отправке! Попробуйте позже.' : 'Error sending request! Try again later.');
    });
  }
});
  
  // Инициализация языка при загрузке страницы
  document.addEventListener('DOMContentLoaded', () => {
    changeLanguage(currentLang);
  });
