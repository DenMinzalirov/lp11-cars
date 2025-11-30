// 3808

window.addEventListener('load', () => {
  const popup1 = document.querySelector('.popup_1')
  const popup2 = document.querySelector('.popup_2')
  const cashBtn = document.getElementById('cash-btn')
  const popupWindow1 = document.getElementById('popup__window_1')
  const popupWindow2 = document.getElementById('popup__window_2')
  const html = document.querySelector('html')
  const body = document.querySelector('body')
  const preloader = document.querySelector('.preloader')
  const currLangDom = document.querySelector('.curr_lang'),
    langSwitcher = document.querySelector('.lang_switcher_outer'),
    langList = document.querySelector('.lang_list'),
    langListItem = [...document.querySelectorAll('.lang_list_item')],
    userLangBrowser = navigator.language || navigator.userLanguage,
    languageParts = userLangBrowser.split('-'),
    userLang = languageParts[0],
    country = html.getAttribute('data-country')

  const hidePreloader = () => {
    html.classList.remove('hide')
    preloader.classList.remove('hide')
    setTimeout(function () {
      preloader.classList.add('hide')
      html.classList.add('hide')
    }, 200)
  }

  hidePreloader()

cashBtn.addEventListener('click', () => {
  popup1.classList.add('popup__show')
  popupWindow1.classList.add('popup__window_show')
  body.classList.add('popup-bg')
})

  const listOfLang = [
    'en',
    'de',
    'pl',
    'ru',
    'fi',
    'pt',
    // 'cz',
    'es',
    'hu',
    'fr',
    'ph',
    'vn',
    'th',
    'jp',
    'dk',
    'no',
    'gr',
    'lt',
    'lv',
    'ee',
    'sk',
    'bg',
    'ro',
  ]

  const countryToLang = {
    de: 'de',
    pl: 'pl',
    ru: 'ru',
    fi: 'fi',
    pt: 'pt',
    // cz: 'cz',
    cs: 'cz',
    es: 'es',
    hu: 'hu',
    fr: 'fr',
    ph: 'ph',
    fil: 'ph',
    vn: 'vn',
    vi: 'vn',
    th: 'th',
    jp: 'jp',
    ja: 'jp',
    dk: 'dk',
    da: 'dk',
    nb: 'no',
    nn: 'no',
    no: 'no',
    gr: 'gr',
    el: 'gr',
    lt: 'lt',
    lv: 'lv',
    ee: 'ee',
    et: 'ee',
    sk: 'sk',
    bg: 'bg',
    ro: 'ro',
    default: 'en',
  }

  const data = {
    by: { countWB: '2000 USD' },
    am: { countWB: '2000 USD' },
    ge: { countWB: '2000 USD' },
    md: { countWB: '2000 USD' },
    mn: { countWB: '2000 USD' },
    tm: { countWB: '2000 USD' },
    kg: { countWB: '2000 USD' },
    tj: { countWB: '2000 USD' },
    pl: { countWB: '1000 EUR' },
    pe: { countWB: '8000 PEN' },
    nz: { countWB: '4000 NZD' },
    ck: { countWB: '4000 NZD' },
    nu: { countWB: '4000 NZD' },
    pn: { countWB: '4000 NZD' },
    tk: { countWB: '4000 NZD' },
    no: { countWB: '20000 NOK' },
    sj: { countWB: '20000 NOK' },
    mx: { countWB: '40000 MXN' },
    kz: { countWB: '800000 KZT' },
    hu: { countWB: '800000 HUF' },
    dk: { countWB: '15000 DKK' },
    fo: { countWB: '15000 DKK' },
    gl: { countWB: '15000 DKK' },
    co: { countWB: '8000000 COP' },
    cl: { countWB: '1600000 CLP' },
    ca: { countWB: '2800 CAD' },
    pm: { countWB: '2800 CAD' },
    // br: { countWB: '7500 BRL' },
    ar: { countWB: '1000000 ARS' },

    az: { countWB: '3500 AZN' },
    ph: { countWB: '100000 PHP' },
    jp: { countWB: '200000 JPY' },
    in: { countWB: '200000 INR' },
    bt: { countWB: '200000 INR' },
    np: { countWB: '200000 INR' },
    vn: { countWB: '51000000 VND' },
    th: { countWB: '68000 THB' },
    // cz: { countWB: '40000 CZK' },

    se: { countWB: '20000 SEK' },
    ro: { countWB: '10000 RON' },
    ch: { countWB: '2000 CHF' },
    li: { countWB: '2000 CHF' },
    bg: { countWB: '4000 BGN' },
    default: { countWB: '2000 EUR' },
  }

  const inputValue = data[country]
    ? data[country].countWB
    : data.default.countWB
  const result = processValue(inputValue)

  function processValue(inputValue) {
    const [numbers, currencyIndex] = inputValue.match(/\d+(\s+\d+)*|\D+/g)
    if (numbers && currencyIndex) {
      const numericValue = numbers.replace(/ /g, '')
      return {
        fullBonus: numericValue + currencyIndex,
        bonusHalf: Math.round(numericValue / 2) + currencyIndex,
        isoBonus: currencyIndex,
        currencyIndex,
      }
    }
    return []
  }

  function changeBonusContent(bonusWrapper, bonus) {
    let formattedNumber
    bonusWrapper.forEach((item) => {
      if (result[bonus].length > 4) {
        formattedNumber = result[bonus].replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
      } else {
        formattedNumber = result[bonus]
      }
      item.textContent = formattedNumber
      item.setAttribute('data-text', formattedNumber)
    })
  }

  const fullBonus = [...document.querySelectorAll('.bonus')]

  changeBonusContent(fullBonus, 'fullBonus')

  if (country) {
    Object.keys(data).forEach((item) => {
      if (item === country) {
        html.classList.add(`curr_${country}`)
      }
    })
  }

  let lang = countryToLang[userLang] || countryToLang.default

  listOfLang.forEach((item) => {
    html.classList.remove(item)
    html.classList.add(lang)
    html.setAttribute('data-lang', lang)
  })

  const changeLanguage = (item) => {
    hidePreloader()

    const lang = item.getAttribute('data-lang')

    listOfLang.forEach((item) => {
      html.classList.contains(item) && html.classList.remove(item)
    })

    html.classList.add(lang)

    html.setAttribute('data-lang', lang)

    langListItem.forEach((item) => {
      item.classList.remove('curr')
    })
    item.classList.add('curr')

    currLangDom.innerHTML = item.innerHTML
  }

  langListItem.forEach((item) => {
    item.classList.remove('curr')
    item.addEventListener('click', () => {
      changeLanguage(item)
    })
  })

  const currLangItem = langListItem.find(
    (item) => item.getAttribute('data-lang') === lang
  )

  if (currLangItem) {
    currLangItem.classList.add('curr')
    currLangDom.innerHTML = currLangItem.innerHTML
  } else {
    currLangDom.innerHTML = `<span>${countryToLang.default}</span>`
  }

  langSwitcher.addEventListener('click', () => {
    langSwitcher.classList.toggle('act')
    langList.classList.toggle('act')
  })

  document.addEventListener('click', function (e) {
    if (!langSwitcher.contains(e.target) && !langSwitcher.contains(e.target)) {
      langSwitcher.classList.remove('act')
      langList.classList.remove('act')
    }
  })

  // Случайный выбор машины для анимации при каждой итерации
  const carImages = ['pics/cars/car 11.png', 'pics/cars/car 12.png']
  const carAnimationContainers = document.querySelectorAll('.car-animation')
  
  function selectRandomCar(carAnimation) {
    const carImg = carAnimation.querySelector('img')
    if (carImg) {
      const randomCar = carImages[Math.floor(Math.random() * carImages.length)]
      carImg.src = randomCar
    }
  }
  
  // Инициализация всех машин
  carAnimationContainers.forEach(carAnimation => {
    // Выбираем машину при загрузке
    selectRandomCar(carAnimation)
    
    // Обработка итерации анимации: проверка состояния и выбор новой машины
    carAnimation.addEventListener('animationiteration', () => {
      // Находим соответствующий lane элемент по позиции left
      const carLeft = carAnimation.style.left;
      let correspondingLane = null;
      
      if (carLeft) {
        const lanes = document.querySelectorAll('.lane');
        lanes.forEach(lane => {
          if (lane.style.left === carLeft) {
            correspondingLane = lane;
          }
        });
      }
      
      // Проверяем состояние lane при достижении низа
      if (correspondingLane) {
        checkCarAtBottom(carAnimation, correspondingLane);
      }
      
      // Если анимация не остановлена, выбираем новую машину
      if (!carAnimation.classList.contains('stopped')) {
        selectRandomCar(carAnimation);
      }
    })
  })
  
  // Функция проверки и остановки машины при достижении низа
  function checkCarAtBottom(carAnimation, laneEl) {
    if (!carAnimation || !laneEl) return;
    
    // Если уже остановлена, не проверяем
    if (carAnimation.classList.contains('stopped')) return;

    // Позиция остановки: перед fencing
    const stopPositionY = -360;

    // Проверяем, есть ли у lane класс flipped
    if (laneEl.classList.contains('flipped')) {
      // Для car-speed-3 (lane с coef3.png) скрываем машину
      if (carAnimation.classList.contains('car-speed-3')) {
        carAnimation.style.display = 'none';
      }
      
      // Переключаем анимацию на carMoveToStop (от верха до stopPositionY)
      // Класс move-to-stop в CSS меняет анимацию с carMoveDown на carMoveToStop
      carAnimation.classList.add('move-to-stop');
      
      // После завершения анимации останавливаем и добавляем маркер stopped
      carAnimation.addEventListener('animationend', function onStopAnimationEnd() {
        carAnimation.classList.remove('move-to-stop');
        carAnimation.classList.add('stopped'); // Маркер, что анимация остановлена
        carAnimation.removeEventListener('animationend', onStopAnimationEnd);
      }, { once: true });
    }
    // Если не flipped - анимация продолжается автоматически (infinite)
  }
  
  // Делаем функцию доступной глобально для использования в index.html
  window.checkCarAtBottom = checkCarAtBottom;

})
