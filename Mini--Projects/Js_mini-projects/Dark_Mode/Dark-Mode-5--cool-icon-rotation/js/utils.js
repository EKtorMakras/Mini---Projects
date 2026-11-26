// ========= Strings ========= //
export function toProperCase(str) {
  return str.charAt(0).toUpperCase() + str.substring(1).toLowerCase();
}

// ========= Numbers ========= //
export function padTo2Digits(num) {
  return num.toString().padStart(2, "0");
}

export function randomNumberBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

export function numberIsEven(number) {
  return number % 2 === 0;
}

export function getAverage(...nums) {
  // An empty sample has no average.
  return nums.length === 0 ? NaN : nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function formatNumber(number, notation, locale) {
  const NUMBER_FORMATTER = new Intl.NumberFormat(locale, {
    notation,
  });

  return NUMBER_FORMATTER.format(number);
}

export function formatCurrency(number, currency = "USD", locale = "en-US") {
  const CURRENCY_FORMATTER = new Intl.NumberFormat(locale, {
    currency: currency,
    style: "currency",
  });

  return CURRENCY_FORMATTER.format(number);
}

// ========= Dates ========= //
export function getNextDay(i, length = 7) {
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  if (!Number.isInteger(length) || length < 1 || length > days.length) {
    throw new RangeError("Day cycle length must be an integer between 1 and 7");
  }
  if (!Number.isInteger(i)) throw new TypeError("Day offset must be an integer");
  const index = new Date().getDay() + 1 + i;
  return days[((index % length) + length) % length];
}

export function formatDate(date = new Date()) {
  return [date.getFullYear(), padTo2Digits(date.getMonth() + 1), padTo2Digits(date.getDate())].join("-");
}

export function formatRelativeDate(toDate, fromDate = new Date(), locale) {
  const DIVISIONS = [
    { amount: 60, name: "seconds" },
    { amount: 60, name: "minutes" },
    { amount: 24, name: "hours" },
    { amount: 7, name: "days" },
    { amount: 4.34524, name: "weeks" },
    { amount: 12, name: "months" },
    { amount: Number.POSITIVE_INFINITY, name: "years" },
  ];

  const RELATIVE_DATE_FORMATTER = new Intl.RelativeTimeFormat(locale, {
    numeric: "auto",
  });

  let duration = (toDate - fromDate) / 1000;
  if (!Number.isFinite(duration)) throw new RangeError("Dates must produce a finite duration");

  for (let i = 0; i < DIVISIONS.length; i++) {
    const division = DIVISIONS[i];
    if (Math.abs(duration) < division.amount) {
      return RELATIVE_DATE_FORMATTER.format(Math.round(duration), division.name);
    }
    duration /= division.amount;
  }
}

// ========= Colors ========= //
export function getColorFromCustomProps(colorName) {
  const color = getComputedStyle(document.documentElement).getPropertyValue(`--clr-${colorName}`);
  return color;
}

// ========= Arrays ========= //
export function arrFirst(array, n = 1) {
  if (n === 1) return array[0];
  return array.filter((_, index) => index < n);
}

export function arrLast(array, n = 1) {
  if (n === 1) return array[array.length - 1];
  return array.filter((_, index) => array.length - index <= n);
}

export function arrRandom(array) {
  return array[randomNumberBetween(0, array.length - 1)];
}

export function arrGetUniqueValues(array, value) {
  return [
    ...new Set(
      array.map((item) => {
        return item[value];
      })
    ),
  ];
}

export function arrGroupBy(array, key) {
  return array.reduce((group, element) => {
    const keyValue = element[key];
    if (!Object.hasOwn(group, keyValue)) {
      Object.defineProperty(group, keyValue, { value: [], enumerable: true, writable: true, configurable: true });
    }
    group[keyValue].push(element);
    return group;
  }, {});
}

export function arrIsNotEmpty(array) {
  return Array.isArray(array) && array.length > 0;
}

export function arrShuffle(array) {
  // Fisher-Yates preserves the original in-place API without random-sort bias.
  for (let i = array.length - 1; i > 0; i--) {
    const j = randomNumberBetween(0, i);
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// ========= DOM ========= //

// Global Event Listener
export function addGlobalEventListener(type = "click", selector, callback, parent = document, options) {
  const listener = (event) => {
    const target = event.target?.nodeType === 1 ? event.target : event.target?.parentElement;
    const match = target?.closest(selector);
    if (match && parent.contains(match)) callback(event, match);
  };
  parent.addEventListener(type, listener, options);
  return () => parent.removeEventListener(type, listener, options);
}

//  Get Dom Element //
export function getDomElement(selection, multiple = false, parent = document) {
  let element;

  if (multiple) {
    element = [...parent.querySelectorAll(selection)];
  } else {
    element = parent.querySelector(selection);
  }

  if (element) {
    return element;
  }

  throw new Error("no element selected");
}

//  Create Element  //
export function createHtmlElement(htmlString) {
  const template = document.createElement("template");
  htmlString = htmlString.trim(); // Never return a text node of whitespace as the result
  template.innerHTML = htmlString;

  return template.content.firstElementChild;
}

export function createElement(options = {}, type = "div") {
  const element = document.createElement(type);
  const booleanAttributes = new Set([
    "allowfullscreen",
    "async",
    "autofocus",
    "autoplay",
    "checked",
    "controls",
    "default",
    "defer",
    "disabled",
    "formnovalidate",
    "hidden",
    "inert",
    "ismap",
    "itemscope",
    "loop",
    "multiple",
    "muted",
    "nomodule",
    "novalidate",
    "open",
    "playsinline",
    "readonly",
    "required",
    "reversed",
    "selected",
  ]);

  Object.entries(options).forEach(([key, value]) => {
    if (value == null) return;
    if (key === "class") {
      const classes = String(value).trim().split(/\s+/).filter(Boolean);
      element.classList.add(...classes);
      return;
    }
    if (key === "dataset") {
      Object.entries(value).forEach(([dataKey, dataValue]) => {
        if (dataValue != null) element.dataset[dataKey] = dataValue;
      });
      return;
    }
    if (key === "text") {
      element.textContent = value;
      return;
    }
    if (booleanAttributes.has(key.toLowerCase()) && typeof value === "boolean") {
      if (value) element.setAttribute(key, "");
      return;
    }
    element.setAttribute(key, value);
  });
  return element;
}

//  Delete All Child Elements  //
export function deleteChildElements(parentElement) {
  parentElement.replaceChildren();
}

// ========= Local Storage ========= //

export function getObjectLs(key) {
  return JSON.parse(localStorage.getItem(key));
}

export function setObjectLs(key, obj) {
  localStorage.setItem(key, JSON.stringify(obj));
}

export function updateItemLs(key, property, value) {
  const obj = getObjectLs(key);

  if (obj) {
    obj[property] = value;
    setObjectLs(key, obj);
  } else {
    setObjectLs(key, {
      [property]: value,
    });
  }
}

// ========= Other ========= //
export function sanitizeInput(inputValue) {
  const div = document.createElement("div");
  div.textContent = inputValue;
  return div.innerHTML;
}

export function copyToClipboard(text) {
  return navigator.clipboard.writeText(text);
}

// Get parameters by name from url
export function getParameterValue(paramName, url = window.location.href) {
  const parsedUrl = new URL(url || window.location.href, window.location.href);
  return parsedUrl.searchParams.get(paramName);
}
