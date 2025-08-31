const searchBtn = document.getElementById("searchBtn");
const searchContainer = document.getElementById("searchContainer");
const closeSearchBtn = document.getElementById("closeSearchBtn");
const header = document.getElementById("header");
const virtualKeyboard = document.getElementById("virtualKeyboard");
const searchInput = document.getElementById("searchInput");

const searchClick = () => {
  searchBtn.style.opacity = "0.43";
  searchContainer.classList.add("active");
  header.style.height = "900px";

  Keyboard.open();
  if (!Keyboard.properties.capsLock) {
    Keyboard._toggleCapsLock();
  }
};

const searchClose = () => {
  searchBtn.style.opacity = "1";
  searchContainer.classList.remove("active");
  header.style.height = "118px";

  Keyboard.close();
};

const Keyboard = {
  elements: {
    main: null,
    keysContainer: null,
    keys: [],
    capsKey: null,
  },

  properties: {
    value: "",
    capsLock: false,
    symbolMode: false,
    keyboardInputs: null,
    keyLayout: [
      "q",
      "w",
      "e",
      "r",
      "t",
      "y",
      "u",
      "ı",
      "o",
      "p",
      "ğ",
      "ü",
      "a",
      "s",
      "d",
      "f",
      "g",
      "h",
      "j",
      "k",
      "l",
      "ş",
      "i",
      "caps",
      "z",
      "x",
      "c",
      "v",
      "b",
      "n",
      "m",
      "ö",
      "ç",
      "backspace",
      "",
      "123",
      "space",
      ",",
      ".",
      "enter",
    ],

    symbolLayout: [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "-",
      "_",
      "/",
      "%",
      ":",
      ";",
      "(",
      ")",
      "₺",
      "&",
      "@",
      '"',
      "?",
      "!",
      "'",
      "+",
      "*",
      "=",
      "[",
      "]",
      "<",
      ">",
      "backspace",
      "",
      "ABC",
      "space",
      "enter",
    ],
  },

  init() {
    this.elements.main = document.createElement("div");
    this.elements.main.classList.add("keyboard", "keyboard--hidden");
    document.body.appendChild(this.elements.main);

    this.elements.keysContainer = document.createElement("div");
    this.elements.keysContainer.classList.add("keyboard__keys");
    this.elements.main.appendChild(this.elements.keysContainer);

    this.elements.keysContainer.appendChild(this._createKeys());
    this.elements.keys =
      this.elements.keysContainer.querySelectorAll(".keyboard__key");

    this.properties.keyboardInputs = document.querySelectorAll(
      ".use-keyboard-input"
    );
    this.properties.keyboardInputs.forEach((element) => {
      element.addEventListener("focus", () => {
        this.open(element.value, (currentValue) => {
          element.value = currentValue;
        });
      });
    });
  },

  _createIconHTML(icon_path) {
    return `<img src="${icon_path}" alt="${icon_path}" class="keyboard-icon">`;
  },

  _createKeyBtn(iconName, class1, onclick, class2) {
    this.keyElement = document.createElement("button");

    // add common attributes and classes
    this.keyElement.setAttribute("type", "button");
    this.keyElement.classList.add("keyboard__key");

    // add specific listeners and classes
    this.keyElement.classList.add(class1, class2);
    this.keyElement.innerHTML = this._createIconHTML(
      iconName || "assets/no-image.png"
    );
    this.keyElement.addEventListener("click", onclick);
  },

  _createKeys() {
    const fragment = document.createDocumentFragment();
    const keyLayout = this.properties.symbolMode
      ? this.properties.symbolLayout
      : this.properties.keyLayout;

    keyLayout.forEach((key) => {
      const insertLineBreak =
        ["ü", "i", "backspace", "0", '"'].indexOf(key) !== -1;

      switch (key) {
        case "backspace":
          this._createKeyBtn(
            "assets/backspace.png",
            "keyboard__key--wide",
            () => {
              this.properties.value = this.properties.value.slice(0, -1);
              this._updateValueInTarget();
            }
          );
          break;

        case "caps":
          this._createKeyBtn(
            "assets/up.png",
            "keyboard__key--activatable",
            () => {
              this.elements.capsKey.classList.toggle("keyboard__key--active");
              this._toggleCapsLock();
            },
            "keyboard__key--wide"
          );
          this.elements.capsKey = this.keyElement;
          break;

        case "enter":
          this._createKeyBtn(
            "assets/left-arrow.png",
            "keyboard__key--wide",
            () => {
              this.properties.value += "\n";
              this._updateValueInTarget();
            }
          );
          break;

        case "space":
          this._createKeyBtn(
            "assets/space.png",
            "keyboard__key--extra--wide",
            () => {
              this.properties.value += " ";
              this._updateValueInTarget();
            }
          );
          break;

        case "123": // Symbols tuşu
          this.keyElement.textContent = "123";
          this.keyElement.addEventListener("click", () => {
            this._toggleSymbolMode();
          });
          break;

        case "ABC": // Harf moduna geri dön
          this.keyElement.textContent = "ABC";
          this.keyElement.addEventListener("click", () => {
            this._toggleSymbolMode();
          });
          break;

        default:
          this._createKeyBtn();
          this.keyElement.textContent = key.toLowerCase();
          this.keyElement.addEventListener("click", () => {
            this.properties.value += this.properties.capsLock
              ? key.toUpperCase()
              : key.toLowerCase();
            this._updateValueInTarget();
          });
          break;
      }

      fragment.appendChild(this.keyElement);

      if (insertLineBreak) {
        fragment.appendChild(document.createElement("br"));
      }
    });

    return fragment;
  },

  _toggleSymbolMode() {
    this.properties.symbolMode = !this.properties.symbolMode; // Mode değiştir
    this.elements.keysContainer.innerHTML = ""; // Tuşları temizle
    this.elements.keysContainer.appendChild(this._createKeys()); // Yeni tuşları ekle
    this.elements.keys =
      this.elements.keysContainer.querySelectorAll(".keyboard__key"); // Yeniden referans al

    if (this.properties.capsLock) {
      this._toggleCapsLock(); // Eğer capslock açık ise, yeniden uygula
      this.elements.capsKey.classList.add("keyboard__key--active"); // CapsLock tuşuna active class'ını ekle
    }
  },

  _updateValueInTarget() {
    this.properties.keyboardInputs.forEach((keyboard) => {
      keyboard.value = this.properties.value;
    });
  },

  _toggleCapsLock() {
    this.properties.capsLock = !this.properties.capsLock;

    for (let key of this.elements.keys) {
      if (key.childElementCount === 0) {
        key.textContent = this.properties.capsLock
          ? key.textContent.toLocaleUpperCase("tr-TR") // Türkçe büyük harfe çevirme
          : key.textContent.toLocaleLowerCase("tr-TR"); // Türkçe küçük harfe çevirme
      }
    }

    // CapsLock tuşuna aktif durumu ekle
    if (this.elements.capsKey) {
      this.elements.capsKey.classList.toggle(
        "keyboard__key--active",
        this.properties.capsLock
      );
    }
  },

  open(initialValue, oninput) {
    this.properties.value = initialValue || "";
    this.elements.main.classList.add("active");
    this.elements.capsKey.classList.add("keyboard__key--active");
  },

  close() {
    this.properties.value = this.properties.value;
    this.elements.main.classList.remove("active");
  },
};

window.addEventListener("DOMContentLoaded", () => {
  Keyboard.init();
});

// Right Click Blocked
document.addEventListener("contextmenu", function (event) {
  event.preventDefault();
});

document.addEventListener("copy", function (event) {
  event.preventDefault();
});

// Barkod
document.addEventListener("DOMContentLoaded", function () {
  const barkod1 = document.getElementById("barkod1");
  const barkod2 = document.getElementById("barkod2");

  barkod1.addEventListener("click", function () {
    barkod1.style.display = "none";
    barkod2.style.display = "flex";
  });

  barkod2.addEventListener("click", function () {
    barkod2.style.display = "none";
    barkod1.style.display = "flex";
  });
});
