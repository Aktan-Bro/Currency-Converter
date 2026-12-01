const KLYUCH = "d5ae2b9ea302083046060b54";
const strany = [
  { kod: "USD", nazvanie: "США — доллар", flag: "us", zapas: 1 },
  { kod: "EUR", nazvanie: "Евросоюз — евро", flag: "eu", zapas: 0.86 },
  { kod: "GBP", nazvanie: "Великобритания — фунт", flag: "gb", zapas: 0.76 },
  { kod: "JPY", nazvanie: "Япония — иена", flag: "jp", zapas: 155 },
  { kod: "CNY", nazvanie: "Китай — юань", flag: "cn", zapas: 7.1 },
  { kod: "RUB", nazvanie: "Россия — рубль", flag: "ru", zapas: 80 },
  { kod: "KGS", nazvanie: "Кыргызстан — сом", flag: "kg", zapas: 87.5 },
  { kod: "KZT", nazvanie: "Казахстан — тенге", flag: "kz", zapas: 520 },
  { kod: "UZS", nazvanie: "Узбекистан — сум", flag: "uz", zapas: 12000 },
  { kod: "TRY", nazvanie: "Турция — лира", flag: "tr", zapas: 42 },
  { kod: "AED", nazvanie: "ОАЭ — дирхам", flag: "ae", zapas: 3.67 },
  { kod: "SAR", nazvanie: "Саудовская Аравия — риял", flag: "sa", zapas: 3.75 },
  { kod: "INR", nazvanie: "Индия — рупия", flag: "in", zapas: 89 },
  { kod: "CAD", nazvanie: "Канада — доллар", flag: "ca", zapas: 1.4 },
  { kod: "AUD", nazvanie: "Австралия — доллар", flag: "au", zapas: 1.53 },
  { kod: "CHF", nazvanie: "Швейцария — франк", flag: "ch", zapas: 0.8 },
  { kod: "SGD", nazvanie: "Сингапур — доллар", flag: "sg", zapas: 1.3567 },
  { kod: "KRW", nazvanie: "Южная Корея — вона", flag: "kr", zapas: 1460 },
  { kod: "MXN", nazvanie: "Мексика — песо", flag: "mx", zapas: 18.4 },
  { kod: "BRL", nazvanie: "Бразилия — реал", flag: "br", zapas: 5.4 },
  { kod: "PLN", nazvanie: "Польша — злотый", flag: "pl", zapas: 3.65 },
  { kod: "SEK", nazvanie: "Швеция — крона", flag: "se", zapas: 9.4 },
  { kod: "NOK", nazvanie: "Норвегия — крона", flag: "no", zapas: 10.1 },
  { kod: "ZAR", nazvanie: "ЮАР — рэнд", flag: "za", zapas: 17.2 },
  { kod: "THB", nazvanie: "Таиланд — бат", flag: "th", zapas: 32.5 }
];
const valyuta1 = document.getElementById("valyuta1");
const valyuta2 = document.getElementById("valyuta2");
const summa1 = document.getElementById("summa1");
const summa2 = document.getElementById("summa2");
const kod1 = document.getElementById("kod1");
const kod2 = document.getElementById("kod2");
const flag1 = document.getElementById("flag1");
const flag2 = document.getElementById("flag2");
const kurs = document.getElementById("kurs");
const obmen = document.getElementById("obmen");
const kursy = {};
strany.forEach(function (strana) {
  kursy[strana.kod] = strana.zapas;
});
let poslednee = "summa1";
let vremyaZagruzki = 0;
let spisok = "";
strany.forEach(function (strana) {
  spisok += `<option value="${strana.kod}">${strana.kod} — ${strana.nazvanie}</option>`;
});
valyuta1.innerHTML = spisok;
valyuta2.innerHTML = spisok;
valyuta1.value = "USD";
valyuta2.value = "SGD";
function kursMezhdu(iz, v) {
  return kursy[v] / kursy[iz];
}
function flagStrany(kod) {
  const strana = strany.find(function (s) {
    return s.kod === kod;
  });
  return `url(https://flagcdn.com/w160/${strana.flag}.png)`;
}
function vChislo(tekst) {
  return parseFloat(tekst.replace(/\s/g, "").replace(",", ".")) || 0;
}
function dveCifry(chislo) {
  return chislo.toFixed(2);
}
function pokazatKurs(k) {
  if (k >= 1) return k.toFixed(2);
  if (k >= 0.01) return k.toFixed(4);
  return k.toFixed(6);
}
function poschitat() {
  if (poslednee === "summa1") {
    summa2.value = dveCifry(vChislo(summa1.value) * kursMezhdu(valyuta1.value, valyuta2.value));
  } else {
    summa1.value = dveCifry(vChislo(summa2.value) * kursMezhdu(valyuta2.value, valyuta1.value));
  }
}
function obnovit() {
  kod1.textContent = valyuta1.value;
  kod2.textContent = valyuta2.value;
  flag1.style.backgroundImage = flagStrany(valyuta1.value);
  flag2.style.backgroundImage = flagStrany(valyuta2.value);
  const k = kursMezhdu(valyuta1.value, valyuta2.value);
  kurs.textContent = `1 ${valyuta1.value} = ${pokazatKurs(k)} ${valyuta2.value}`;
  poschitat();
}
valyuta1.addEventListener("change", obnovit);
valyuta2.addEventListener("change", obnovit);
summa1.addEventListener("input", function () {
  poslednee = "summa1";
  poschitat();
});
summa2.addEventListener("input", function () {
  poslednee = "summa2";
  poschitat();
});
obmen.addEventListener("click", function () {
  const vremenno = valyuta1.value;
  valyuta1.value = valyuta2.value;
  valyuta2.value = vremenno;
  obnovit();
});
async function zagruzitKursy() {
  if (KLYUCH === "d5ae2b9ea302083046060b54") return;
  try {
    const otvet = await fetch(`https://v6.exchangerate-api.com/v6/${KLYUCH}/latest/USD`);
    const dannye = await otvet.json();
    if (dannye.result !== "success") {
      throw new Error(dannye["error-type"]);
    }
    strany.forEach(function (strana) {
      const noviiKurs = dannye.conversion_rates[strana.kod];
      if (noviiKurs) {
        kursy[strana.kod] = noviiKurs;
      }
    });
    vremyaZagruzki = Date.now();
    obnovit();
  } catch (oshibka) {
    console.log("Ошибка API:", oshibka.message);
  }
}
setInterval(zagruzitKursy, 60 * 60 * 1000);
document.addEventListener("visibilitychange", function () {
  const proshlo = Date.now() - vremyaZagruzki;
  if (!document.hidden && proshlo > 10 * 60 * 1000) {
    zagruzitKursy();
  }
});
obnovit();
zagruzitKursy();