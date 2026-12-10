import * as THREE from "three";

// All 195 sovereign countries (193 UN member states + Holy See + Palestine)
// Compact specs rendered onto a crisp Canvas 2D texture atlas.
// Types:
//   h: horizontal stripes [color, weight?]...
//   v: vertical stripes [color, weight?]...
//   c: custom emblem/layout drawn by code
export const WORLD_FLAGS = [
  { code: "AF", name: "Afghanistan", type: "v", s: ["#111111", "#bf0000", "#007a3d"], em: "seal_gold" },
  { code: "AL", name: "Albania", type: "solid", bg: "#e41e20", em: "eagle_black" },
  { code: "DZ", name: "Algeria", type: "v", s: ["#006233", "#ffffff"], em: "crescent_red" },
  { code: "AD", name: "Andorra", type: "v", s: ["#10069f", "#fedd00", "#d50032"], em: "crest_gold" },
  { code: "AO", name: "Angola", type: "h", s: ["#cc092f", "#111111"], em: "angola" },
  { code: "AG", name: "Antigua and Barbuda", type: "ag" },
  { code: "AR", name: "Argentina", type: "h", s: ["#74acdf", "#ffffff", "#74acdf"], em: "sun_gold" },
  { code: "AM", name: "Armenia", type: "h", s: ["#d90012", "#0033a0", "#f2a800"] },
  { code: "AU", name: "Australia", type: "union", bg: "#012169", stars: "au" },
  { code: "AT", name: "Austria", type: "h", s: ["#ed2939", "#ffffff", "#ed2939"] },
  { code: "AZ", name: "Azerbaijan", type: "h", s: ["#0092bc", "#e4002b", "#00af66"], em: "crescent_white" },
  { code: "BS", name: "Bahamas", type: "tri_h", s: ["#00778b", "#ffc72c", "#00778b"], tri: "#111111" },
  { code: "BH", name: "Bahrain", type: "serrated", c1: "#ffffff", c2: "#ce1126", teeth: 5 },
  { code: "BD", name: "Bangladesh", type: "disc", bg: "#006a4e", fg: "#f42a41", ox: -0.05 },
  { code: "BB", name: "Barbados", type: "v", s: ["#00267f", "#ffc726", "#00267f"], em: "trident" },
  { code: "BY", name: "Belarus", type: "by" },
  { code: "BE", name: "Belgium", type: "v", s: ["#111111", "#fae042", "#ed2939"] },
  { code: "BZ", name: "Belize", type: "bz" },
  { code: "BJ", name: "Benin", type: "bj" },
  { code: "BT", name: "Bhutan", type: "diag2", c1: "#ffcf00", c2: "#ff4e12", em: "dragon_white" },
  { code: "BO", name: "Bolivia", type: "h", s: ["#d52b1e", "#f9e300", "#007934"] },
  { code: "BA", name: "Bosnia and Herzegovina", type: "ba" },
  { code: "BW", name: "Botswana", type: "hw", s: [["#6da9d2", 9], ["#ffffff", 1], ["#111111", 4], ["#ffffff", 1], ["#6da9d2", 9]] },
  { code: "BR", name: "Brazil", type: "br" },
  { code: "BN", name: "Brunei", type: "bn" },
  { code: "BG", name: "Bulgaria", type: "h", s: ["#ffffff", "#00966e", "#d62612"] },
  { code: "BF", name: "Burkina Faso", type: "h", s: ["#ef2b2d", "#009e49"], em: "star_gold" },
  { code: "BI", name: "Burundi", type: "bi" },
  { code: "CV", name: "Cabo Verde", type: "cv" },
  { code: "KH", name: "Cambodia", type: "hw", s: [["#032ea1", 1], ["#e00025", 2], ["#032ea1", 1]], em: "temple_white" },
  { code: "CM", name: "Cameroon", type: "v", s: ["#007a5e", "#ce1126", "#fcd116"], em: "star_gold" },
  { code: "CA", name: "Canada", type: "vw", s: [["#ff0000", 1], ["#ffffff", 2], ["#ff0000", 1]], em: "maple" },
  { code: "CF", name: "Central African Republic", type: "cf" },
  { code: "TD", name: "Chad", type: "v", s: ["#002664", "#fecb00", "#c60c30"] },
  { code: "CL", name: "Chile", type: "cl" },
  { code: "CN", name: "China", type: "cn" },
  { code: "CO", name: "Colombia", type: "hw", s: [["#fcd116", 2], ["#003893", 1], ["#ce1126", 1]] },
  { code: "KM", name: "Comoros", type: "km" },
  { code: "CG", name: "Congo", type: "diag3", c1: "#009543", c2: "#fbde4a", c3: "#dc241f" },
  { code: "CD", name: "DR Congo", type: "cd" },
  { code: "CR", name: "Costa Rica", type: "hw", s: [["#002b7f", 1], ["#ffffff", 1], ["#ce1126", 2], ["#ffffff", 1], ["#002b7f", 1]] },
  { code: "CI", name: "Cote d'Ivoire", type: "v", s: ["#f77f00", "#ffffff", "#009e60"] },
  { code: "HR", name: "Croatia", type: "h", s: ["#ff0000", "#ffffff", "#171796"], em: "checker_shield" },
  { code: "CU", name: "Cuba", type: "cu" },
  { code: "CY", name: "Cyprus", type: "solid", bg: "#ffffff", em: "cyprus" },
  { code: "CZ", name: "Czechia", type: "tri_h", s: ["#ffffff", "#d7141a"], tri: "#11457e" },
  { code: "DK", name: "Denmark", type: "nordic", bg: "#c60c30", c1: "#ffffff" },
  { code: "DJ", name: "Djibouti", type: "tri_h", s: ["#6ab2e7", "#12ad2b"], tri: "#ffffff", em: "star_hoist_red" },
  { code: "DM", name: "Dominica", type: "dm" },
  { code: "DO", name: "Dominican Republic", type: "do" },
  { code: "EC", name: "Ecuador", type: "hw", s: [["#ffdd00", 2], ["#034ea2", 1], ["#ed1c24", 1]], em: "crest_gold" },
  { code: "EG", name: "Egypt", type: "h", s: ["#ce1126", "#ffffff", "#111111"], em: "seal_gold" },
  { code: "SV", name: "El Salvador", type: "h", s: ["#0f47af", "#ffffff", "#0f47af"], em: "crest_gold" },
  { code: "GQ", name: "Equatorial Guinea", type: "tri_h", s: ["#3e9a00", "#ffffff", "#e32118"], tri: "#0073ce", em: "crest_gold" },
  { code: "ER", name: "Eritrea", type: "er" },
  { code: "EE", name: "Estonia", type: "h", s: ["#0072ce", "#111111", "#ffffff"] },
  { code: "SZ", name: "Eswatini", type: "sz" },
  { code: "ET", name: "Ethiopia", type: "h", s: ["#078930", "#fcdd09", "#da121a"], em: "ethiopia" },
  { code: "FJ", name: "Fiji", type: "union", bg: "#68bfe5", stars: "shield" },
  { code: "FI", name: "Finland", type: "nordic", bg: "#ffffff", c1: "#003580" },
  { code: "FR", name: "France", type: "v", s: ["#002395", "#ffffff", "#ed2939"] },
  { code: "GA", name: "Gabon", type: "h", s: ["#009e60", "#fcd116", "#3a75c4"] },
  { code: "GM", name: "Gambia", type: "hw", s: [["#ce1126", 6], ["#ffffff", 1], ["#0c1c8c", 4], ["#ffffff", 1], ["#3a7728", 6]] },
  { code: "GE", name: "Georgia", type: "ge" },
  { code: "DE", name: "Germany", type: "h", s: ["#111111", "#dd0000", "#ffce00"] },
  { code: "GH", name: "Ghana", type: "h", s: ["#cf0921", "#fcd116", "#006b3f"], em: "star_black" },
  { code: "GR", name: "Greece", type: "gr" },
  { code: "GD", name: "Grenada", type: "gd" },
  { code: "GT", name: "Guatemala", type: "v", s: ["#4997d0", "#ffffff", "#4997d0"], em: "crest_green" },
  { code: "GN", name: "Guinea", type: "v", s: ["#ce1126", "#fcd116", "#009460"] },
  { code: "GW", name: "Guinea-Bissau", type: "bj_rev" },
  { code: "GY", name: "Guyana", type: "gy" },
  { code: "HT", name: "Haiti", type: "h", s: ["#00209f", "#d21034"], em: "white_box" },
  { code: "HN", name: "Honduras", type: "h", s: ["#00bce4", "#ffffff", "#00bce4"], em: "stars5_blue" },
  { code: "HU", name: "Hungary", type: "h", s: ["#cd2a3e", "#ffffff", "#436f4d"] },
  { code: "IS", name: "Iceland", type: "nordic2", bg: "#02529c", c1: "#ffffff", c2: "#dc1e35" },
  { code: "IN", name: "India", type: "h", s: ["#ff9933", "#ffffff", "#138808"], em: "chakra" },
  { code: "ID", name: "Indonesia", type: "h", s: ["#ff0000", "#ffffff"] },
  { code: "IR", name: "Iran", type: "h", s: ["#239f40", "#ffffff", "#da0000"], em: "iran" },
  { code: "IQ", name: "Iraq", type: "h", s: ["#ce1126", "#ffffff", "#111111"], em: "iraq" },
  { code: "IE", name: "Ireland", type: "v", s: ["#169b62", "#ffffff", "#ff883e"] },
  { code: "IL", name: "Israel", type: "il" },
  { code: "IT", name: "Italy", type: "v", s: ["#009246", "#ffffff", "#ce2b37"] },
  { code: "JM", name: "Jamaica", type: "jm" },
  { code: "JP", name: "Japan", type: "disc", bg: "#ffffff", fg: "#bc002d", ox: 0 },
  { code: "JO", name: "Jordan", type: "tri_h", s: ["#111111", "#ffffff", "#007a3d"], tri: "#ce1126", em: "star_hoist_white" },
  { code: "KZ", name: "Kazakhstan", type: "solid", bg: "#00afca", em: "kz" },
  { code: "KE", name: "Kenya", type: "ke" },
  { code: "KI", name: "Kiribati", type: "ki" },
  { code: "KP", name: "North Korea", type: "kp" },
  { code: "KR", name: "South Korea", type: "kr" },
  { code: "KW", name: "Kuwait", type: "kw" },
  { code: "KG", name: "Kyrgyzstan", type: "solid", bg: "#e8112d", em: "kg" },
  { code: "LA", name: "Laos", type: "hw", s: [["#ce1126", 1], ["#002868", 2], ["#ce1126", 1]], em: "disc_white" },
  { code: "LV", name: "Latvia", type: "hw", s: [["#9e3039", 2], ["#ffffff", 1], ["#9e3039", 2]] },
  { code: "LB", name: "Lebanon", type: "hw", s: [["#ee161f", 1], ["#ffffff", 2], ["#ee161f", 1]], em: "cedar" },
  { code: "LS", name: "Lesotho", type: "h", s: ["#00209f", "#ffffff", "#009543"], em: "hat_black" },
  { code: "LR", name: "Liberia", type: "stripes_canton", stripes: 11, c1: "#bf0a30", c2: "#ffffff", canton: "#002868", em: "star1" },
  { code: "LY", name: "Libya", type: "hw", s: [["#e70013", 1], ["#111111", 2], ["#239e46", 1]], em: "crescent_white" },
  { code: "LI", name: "Liechtenstein", type: "h", s: ["#002b7f", "#ce1126"], em: "crown" },
  { code: "LT", name: "Lithuania", type: "h", s: ["#fdb913", "#006a44", "#c1272d"] },
  { code: "LU", name: "Luxembourg", type: "h", s: ["#ed2939", "#ffffff", "#00a1de"] },
  { code: "MG", name: "Madagascar", type: "mg" },
  { code: "MW", name: "Malawi", type: "h", s: ["#111111", "#ce1126", "#339e35"], em: "mw" },
  { code: "MY", name: "Malaysia", type: "stripes_canton", stripes: 14, c1: "#cc0001", c2: "#ffffff", canton: "#010066", em: "crescent_gold" },
  { code: "MV", name: "Maldives", type: "mv" },
  { code: "ML", name: "Mali", type: "v", s: ["#14b53a", "#fcd116", "#ce1126"] },
  { code: "MT", name: "Malta", type: "v", s: ["#ffffff", "#cf142b"], em: "mt" },
  { code: "MH", name: "Marshall Islands", type: "mh" },
  { code: "MR", name: "Mauritania", type: "hw", s: [["#d01c1f", 1], ["#00a95c", 3], ["#d01c1f", 1]], em: "crescent_gold_center" },
  { code: "MU", name: "Mauritius", type: "h", s: ["#ea2839", "#1a206d", "#ffd500", "#00a551"] },
  { code: "MX", name: "Mexico", type: "v", s: ["#006847", "#ffffff", "#ce1126"], em: "crest_brown" },
  { code: "FM", name: "Micronesia", type: "solid", bg: "#75b2dd", em: "fm" },
  { code: "MD", name: "Moldova", type: "v", s: ["#0046ae", "#ffd200", "#cc092f"], em: "crest_gold" },
  { code: "MC", name: "Monaco", type: "h", s: ["#ce1126", "#ffffff"] },
  { code: "MN", name: "Mongolia", type: "v", s: ["#da2032", "#0066b3", "#da2032"], em: "mn" },
  { code: "ME", name: "Montenegro", type: "me" },
  { code: "MA", name: "Morocco", type: "solid", bg: "#c1272d", em: "ma" },
  { code: "MZ", name: "Mozambique", type: "mz" },
  { code: "MM", name: "Myanmar", type: "h", s: ["#fecb00", "#34b233", "#ea2839"], em: "star_white_lg" },
  { code: "NA", name: "Namibia", type: "na" },
  { code: "NR", name: "Nauru", type: "nr" },
  { code: "NP", name: "Nepal", type: "np" },
  { code: "NL", name: "Netherlands", type: "h", s: ["#ae1c28", "#ffffff", "#21468b"] },
  { code: "NZ", name: "New Zealand", type: "union", bg: "#00247d", stars: "nz" },
  { code: "NI", name: "Nicaragua", type: "h", s: ["#0067c6", "#ffffff", "#0067c6"], em: "crest_gold" },
  { code: "NE", name: "Niger", type: "h", s: ["#e05206", "#ffffff", "#0db02b"], em: "disc_orange" },
  { code: "NG", name: "Nigeria", type: "v", s: ["#008751", "#ffffff", "#008751"] },
  { code: "MK", name: "North Macedonia", type: "mk" },
  { code: "NO", name: "Norway", type: "nordic2", bg: "#ba0c2f", c1: "#ffffff", c2: "#00205b" },
  { code: "OM", name: "Oman", type: "om" },
  { code: "PK", name: "Pakistan", type: "pk" },
  { code: "PW", name: "Palau", type: "disc", bg: "#0085ca", fg: "#ffd100", ox: -0.05 },
  { code: "PS", name: "Palestine", type: "tri_h", s: ["#111111", "#ffffff", "#009736"], tri: "#ee2a35" },
  { code: "PA", name: "Panama", type: "pa" },
  { code: "PG", name: "Papua New Guinea", type: "pg" },
  { code: "PY", name: "Paraguay", type: "h", s: ["#d52b1e", "#ffffff", "#0038a8"], em: "seal_gold" },
  { code: "PE", name: "Peru", type: "v", s: ["#d91023", "#ffffff", "#d91023"] },
  { code: "PH", name: "Philippines", type: "tri_h", s: ["#0038a8", "#ce1126"], tri: "#ffffff", em: "ph" },
  { code: "PL", name: "Poland", type: "h", s: ["#ffffff", "#dc143c"] },
  { code: "PT", name: "Portugal", type: "pt" },
  { code: "QA", name: "Qatar", type: "serrated", c1: "#ffffff", c2: "#8a1538", teeth: 9 },
  { code: "RO", name: "Romania", type: "v", s: ["#002b7f", "#fcd116", "#ce1126"] },
  { code: "RU", name: "Russia", type: "h", s: ["#ffffff", "#0039a6", "#d52b1e"] },
  { code: "RW", name: "Rwanda", type: "hw", s: [["#00a1de", 2], ["#fad201", 1], ["#20603d", 1]], em: "rw" },
  { code: "KN", name: "Saint Kitts and Nevis", type: "kn" },
  { code: "LC", name: "Saint Lucia", type: "lc" },
  { code: "VC", name: "Saint Vincent", type: "vw", s: [["#0072c6", 1], ["#fcd116", 2], ["#009e60", 1]], em: "vc" },
  { code: "WS", name: "Samoa", type: "ws" },
  { code: "SM", name: "San Marino", type: "h", s: ["#ffffff", "#5eb6e4"], em: "crest_gold" },
  { code: "ST", name: "Sao Tome and Principe", type: "st" },
  { code: "SA", name: "Saudi Arabia", type: "solid", bg: "#006c35", em: "sa" },
  { code: "SN", name: "Senegal", type: "v", s: ["#00853f", "#fdef42", "#e31b23"], em: "star_green" },
  { code: "RS", name: "Serbia", type: "h", s: ["#c6363c", "#0c4076", "#ffffff"], em: "crest_left" },
  { code: "SC", name: "Seychelles", type: "sc" },
  { code: "SL", name: "Sierra Leone", type: "h", s: ["#1eb53a", "#ffffff", "#0072c6"] },
  { code: "SG", name: "Singapore", type: "h", s: ["#ef3340", "#ffffff"], em: "sg" },
  { code: "SK", name: "Slovakia", type: "h", s: ["#ffffff", "#0b4ea2", "#ee1c25"], em: "crest_left" },
  { code: "SI", name: "Slovenia", type: "h", s: ["#ffffff", "#005da4", "#ed1c24"], em: "crest_left_top" },
  { code: "SB", name: "Solomon Islands", type: "sb" },
  { code: "SO", name: "Somalia", type: "solid", bg: "#4189dd", em: "star_white_lg" },
  { code: "ZA", name: "South Africa", type: "za" },
  { code: "SS", name: "South Sudan", type: "ss" },
  { code: "ES", name: "Spain", type: "hw", s: [["#aa151b", 1], ["#f1bf00", 2], ["#aa151b", 1]], em: "crest_left" },
  { code: "LK", name: "Sri Lanka", type: "lk" },
  { code: "SD", name: "Sudan", type: "tri_h", s: ["#d21034", "#ffffff", "#111111"], tri: "#007229" },
  { code: "SR", name: "Suriname", type: "hw", s: [["#377e3f", 2], ["#ffffff", 1], ["#b40a2d", 4], ["#ffffff", 1], ["#377e3f", 2]], em: "star_gold" },
  { code: "SE", name: "Sweden", type: "nordic", bg: "#006aa7", c1: "#fecc00" },
  { code: "CH", name: "Switzerland", type: "solid", bg: "#d52b1e", em: "swiss" },
  { code: "SY", name: "Syria", type: "h", s: ["#ce1126", "#ffffff", "#111111"], em: "stars2_green" },
  { code: "TJ", name: "Tajikistan", type: "hw", s: [["#cc0000", 2], ["#ffffff", 3], ["#006600", 2]], em: "tj" },
  { code: "TZ", name: "Tanzania", type: "tz" },
  { code: "TH", name: "Thailand", type: "hw", s: [["#a51931", 1], ["#ffffff", 1], ["#2d2a4a", 2], ["#ffffff", 1], ["#a51931", 1]] },
  { code: "TL", name: "Timor-Leste", type: "tl" },
  { code: "TG", name: "Togo", type: "tg" },
  { code: "TO", name: "Tonga", type: "to" },
  { code: "TT", name: "Trinidad and Tobago", type: "tt" },
  { code: "TN", name: "Tunisia", type: "solid", bg: "#e70013", em: "tn" },
  { code: "TR", name: "Turkey", type: "solid", bg: "#e30a17", em: "crescent_white_center" },
  { code: "TM", name: "Turkmenistan", type: "tm" },
  { code: "TV", name: "Tuvalu", type: "union", bg: "#009fda", stars: "tv" },
  { code: "UG", name: "Uganda", type: "h", s: ["#111111", "#fcdc04", "#d90000", "#111111", "#fcdc04", "#d90000"], em: "disc_white_sm" },
  { code: "UA", name: "Ukraine", type: "h", s: ["#005bbb", "#ffd500"] },
  { code: "AE", name: "UAE", type: "ae" },
  { code: "GB", name: "United Kingdom", type: "gb" },
  { code: "US", name: "United States", type: "stripes_canton", stripes: 13, c1: "#b22234", c2: "#ffffff", canton: "#3c3b6e", em: "us_stars" },
  { code: "UY", name: "Uruguay", type: "uy" },
  { code: "UZ", name: "Uzbekistan", type: "uz" },
  { code: "VU", name: "Vanuatu", type: "vu" },
  { code: "VA", name: "Vatican City", type: "v", s: ["#ffe000", "#ffffff"], em: "crest_gold_right" },
  { code: "VE", name: "Venezuela", type: "h", s: ["#ffcc00", "#00247d", "#cf142b"], em: "ve" },
  { code: "VN", name: "Vietnam", type: "solid", bg: "#da251d", em: "star_gold_lg" },
  { code: "YE", name: "Yemen", type: "h", s: ["#ce1126", "#ffffff", "#111111"] },
  { code: "ZM", name: "Zambia", type: "zm" },
  { code: "ZW", name: "Zimbabwe", type: "zw" },
];

function drawStar(ctx, cx, cy, rOuter, rInner, points, color, rot = -Math.PI / 2) {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = rot + (i * Math.PI) / points;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawCrescent(ctx, cx, cy, r, bg, fg) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = fg;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + r * 0.28, cy, r * 0.8, 0, Math.PI * 2);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.restore();
}

function drawUnionJack(ctx, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = "#012169";
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = h * 0.22;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y + h);
  ctx.moveTo(x + w, y);
  ctx.lineTo(x, y + h);
  ctx.stroke();

  ctx.strokeStyle = "#c8102e";
  ctx.lineWidth = h * 0.1;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y + h);
  ctx.moveTo(x + w, y);
  ctx.lineTo(x, y + h);
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x, y + h * 0.35, w, h * 0.3);
  ctx.fillRect(x + w * 0.4, y, w * 0.2, h);

  ctx.fillStyle = "#c8102e";
  ctx.fillRect(x, y + h * 0.41, w, h * 0.18);
  ctx.fillRect(x + w * 0.44, y, w * 0.12, h);
  ctx.restore();
}

function drawEmblem(ctx, em, x, y, w, h) {
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  const u = Math.min(w, h);
  switch (em) {
    case "star_gold":
      drawStar(ctx, cx, cy, u * 0.16, u * 0.065, 5, "#fcd116");
      break;
    case "star_gold_lg":
      drawStar(ctx, cx, cy, u * 0.28, u * 0.11, 5, "#ffff00");
      break;
    case "star_white_lg":
      drawStar(ctx, cx, cy, u * 0.27, u * 0.105, 5, "#ffffff");
      break;
    case "star_black":
      drawStar(ctx, cx, cy, u * 0.16, u * 0.065, 5, "#111111");
      break;
    case "star_green":
      drawStar(ctx, cx, cy, u * 0.16, u * 0.065, 5, "#00853f");
      break;
    case "stars2_green":
      drawStar(ctx, x + w * 0.35, cy, u * 0.11, u * 0.045, 5, "#007a3d");
      drawStar(ctx, x + w * 0.65, cy, u * 0.11, u * 0.045, 5, "#007a3d");
      break;
    case "stars5_blue":
      drawStar(ctx, cx, cy, u * 0.055, u * 0.022, 5, "#00bce4");
      drawStar(ctx, x + w * 0.4, y + h * 0.43, u * 0.055, u * 0.022, 5, "#00bce4");
      drawStar(ctx, x + w * 0.4, y + h * 0.57, u * 0.055, u * 0.022, 5, "#00bce4");
      drawStar(ctx, x + w * 0.6, y + h * 0.43, u * 0.055, u * 0.022, 5, "#00bce4");
      drawStar(ctx, x + w * 0.6, y + h * 0.57, u * 0.055, u * 0.022, 5, "#00bce4");
      break;
    case "star_hoist_red":
      drawStar(ctx, x + w * 0.16, cy, u * 0.12, u * 0.048, 5, "#d7141a");
      break;
    case "star_hoist_white":
      drawStar(ctx, x + w * 0.15, cy, u * 0.09, u * 0.04, 7, "#ffffff");
      break;
    case "disc_white":
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "disc_white_sm":
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d90000";
      ctx.beginPath();
      ctx.arc(cx, cy - u * 0.03, u * 0.04, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "disc_orange":
      ctx.fillStyle = "#e05206";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.13, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "chakra": {
      ctx.strokeStyle = "#000080";
      ctx.lineWidth = Math.max(1, u * 0.022);
      const r = u * 0.14;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        ctx.lineTo(cx - Math.cos(a) * r, cy - Math.sin(a) * r);
        ctx.stroke();
      }
      break;
    }
    case "sun_gold":
      ctx.fillStyle = "#fcbf49";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.11, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "crescent_white":
      drawCrescent(ctx, cx - u * 0.02, cy, u * 0.14, "#e4002b", "#ffffff");
      drawStar(ctx, cx + u * 0.12, cy, u * 0.06, u * 0.025, 8, "#ffffff");
      break;
    case "crescent_white_center":
      drawCrescent(ctx, cx - u * 0.04, cy, u * 0.22, "#e30a17", "#ffffff");
      drawStar(ctx, cx + u * 0.18, cy, u * 0.1, u * 0.04, 5, "#ffffff");
      break;
    case "crescent_red":
      drawCrescent(ctx, cx, cy, u * 0.22, "#ffffff", "#d21034");
      ctx.fillStyle = "#006233";
      ctx.beginPath();
      ctx.arc(cx - u * 0.1, cy, u * 0.22, Math.PI * 0.5, Math.PI * 1.5);
      ctx.fill();
      drawCrescent(ctx, cx, cy, u * 0.21, "#006233", "#d21034");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(cx, y, w * 0.5, h);
      drawCrescent(ctx, cx + u * 0.02, cy, u * 0.18, "#ffffff", "#d21034");
      drawStar(ctx, cx + u * 0.09, cy, u * 0.09, u * 0.036, 5, "#d21034");
      break;
    case "crescent_gold_center":
      drawCrescent(ctx, cx, cy + u * 0.04, u * 0.16, "#00a95c", "#ffd700");
      ctx.save();
      ctx.fillStyle = "#00a95c";
      ctx.fillRect(cx - u * 0.2, cy - u * 0.22, u * 0.4, u * 0.2);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(cx, cy - u * 0.02, u * 0.16, 0, Math.PI);
      ctx.fillStyle = "#ffd700";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy - u * 0.06, u * 0.15, 0, Math.PI);
      ctx.fillStyle = "#00a95c";
      ctx.fill();
      drawStar(ctx, cx, cy - u * 0.06, u * 0.08, u * 0.032, 5, "#ffd700");
      break;
    case "maple":
      ctx.fillStyle = "#ff0000";
      ctx.beginPath();
      ctx.moveTo(cx, cy - u * 0.28);
      ctx.lineTo(cx + u * 0.12, cy - u * 0.06);
      ctx.lineTo(cx + u * 0.26, cy - u * 0.08);
      ctx.lineTo(cx + u * 0.14, cy + u * 0.1);
      ctx.lineTo(cx + u * 0.03, cy + u * 0.12);
      ctx.lineTo(cx + u * 0.03, cy + u * 0.28);
      ctx.lineTo(cx - u * 0.03, cy + u * 0.28);
      ctx.lineTo(cx - u * 0.03, cy + u * 0.12);
      ctx.lineTo(cx - u * 0.14, cy + u * 0.1);
      ctx.lineTo(cx - u * 0.26, cy - u * 0.08);
      ctx.lineTo(cx - u * 0.12, cy - u * 0.06);
      ctx.closePath();
      ctx.fill();
      break;
    case "cedar":
      ctx.fillStyle = "#00a651";
      ctx.beginPath();
      ctx.moveTo(cx, cy - u * 0.2);
      ctx.lineTo(cx + u * 0.16, cy + u * 0.12);
      ctx.lineTo(cx - u * 0.16, cy + u * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(cx - u * 0.03, cy + u * 0.12, u * 0.06, u * 0.08);
      break;
    case "swiss":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(cx - u * 0.09, cy - u * 0.27, u * 0.18, u * 0.54);
      ctx.fillRect(cx - u * 0.27, cy - u * 0.09, u * 0.54, u * 0.18);
      break;
    case "trident":
      ctx.fillStyle = "#111111";
      ctx.fillRect(cx - u * 0.025, cy - u * 0.18, u * 0.05, u * 0.36);
      ctx.fillRect(cx - u * 0.12, cy - u * 0.15, u * 0.04, u * 0.22);
      ctx.fillRect(cx + u * 0.08, cy - u * 0.15, u * 0.04, u * 0.22);
      ctx.fillRect(cx - u * 0.12, cy + u * 0.04, u * 0.24, u * 0.04);
      break;
    case "eagle_black":
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.ellipse(cx, cy, u * 0.14, u * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - u * 0.26, cy - u * 0.08);
      ctx.lineTo(cx + u * 0.26, cy - u * 0.08);
      ctx.lineTo(cx, cy + u * 0.12);
      ctx.closePath();
      ctx.fill();
      break;
    case "checker_shield":
      ctx.fillStyle = "#ff0000";
      ctx.fillRect(cx - u * 0.11, cy - u * 0.13, u * 0.22, u * 0.26);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(cx - u * 0.11, cy - u * 0.13, u * 0.11, u * 0.13);
      ctx.fillRect(cx, cy, u * 0.11, u * 0.13);
      break;
    case "temple_white":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(cx - u * 0.22, cy + u * 0.05, u * 0.44, u * 0.1);
      ctx.fillRect(cx - u * 0.16, cy - u * 0.08, u * 0.08, u * 0.15);
      ctx.fillRect(cx - u * 0.05, cy - u * 0.15, u * 0.1, u * 0.22);
      ctx.fillRect(cx + u * 0.08, cy - u * 0.08, u * 0.08, u * 0.15);
      break;
    case "cyprus":
      ctx.fillStyle = "#d57800";
      ctx.beginPath();
      ctx.ellipse(cx, cy - u * 0.04, u * 0.24, u * 0.11, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#4e5b31";
      ctx.lineWidth = Math.max(1.5, u * 0.04);
      ctx.beginPath();
      ctx.arc(cx, cy + u * 0.06, u * 0.22, 0.3, Math.PI - 0.3);
      ctx.stroke();
      break;
    case "crown":
      ctx.fillStyle = "#ffd83d";
      ctx.beginPath();
      ctx.arc(x + w * 0.18, y + h * 0.24, u * 0.1, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "angola":
      ctx.strokeStyle = "#ffd100";
      ctx.lineWidth = Math.max(2, u * 0.05);
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.16, -0.8, 1.4);
      ctx.stroke();
      drawStar(ctx, cx - u * 0.02, cy, u * 0.08, u * 0.032, 5, "#ffd100");
      break;
    case "ethiopia":
      ctx.fillStyle = "#0f47af";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.2, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx, cy, u * 0.14, u * 0.055, 5, "#fcdd09");
      break;
    case "iran":
      ctx.fillStyle = "#da0000";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.11, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "iraq":
      ctx.fillStyle = "#007a3d";
      ctx.fillRect(cx - u * 0.28, cy - u * 0.04, u * 0.56, u * 0.08);
      break;
    case "sa":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(cx - u * 0.28, cy - u * 0.14, u * 0.56, u * 0.14);
      ctx.fillRect(cx - u * 0.24, cy + u * 0.12, u * 0.48, u * 0.045);
      break;
    case "ma":
      ctx.strokeStyle = "#006233";
      ctx.lineWidth = Math.max(1.5, u * 0.045);
      ctx.beginPath();
      for (let i = 0; i <= 5; i++) {
        const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
        const px = cx + Math.cos(a) * u * 0.2;
        const py = cy + Math.sin(a) * u * 0.2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      break;
    case "tn":
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.24, 0, Math.PI * 2);
      ctx.fill();
      drawCrescent(ctx, cx - u * 0.02, cy, u * 0.14, "#ffffff", "#e70013");
      drawStar(ctx, cx + u * 0.09, cy, u * 0.07, u * 0.028, 5, "#e70013");
      break;
    case "fm":
      drawStar(ctx, cx, cy - u * 0.22, u * 0.09, u * 0.036, 5, "#ffffff");
      drawStar(ctx, cx, cy + u * 0.22, u * 0.09, u * 0.036, 5, "#ffffff");
      drawStar(ctx, cx - u * 0.22, cy, u * 0.09, u * 0.036, 5, "#ffffff");
      drawStar(ctx, cx + u * 0.22, cy, u * 0.09, u * 0.036, 5, "#ffffff");
      break;
    case "kz":
      ctx.fillStyle = "#fec50c";
      ctx.beginPath();
      ctx.arc(cx + u * 0.04, cy - u * 0.04, u * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(x + w * 0.05, y + h * 0.08, w * 0.05, h * 0.84);
      break;
    case "kg":
      ctx.fillStyle = "#ffef00";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e8112d";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.14, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "mn":
      ctx.fillStyle = "#f9cf02";
      ctx.fillRect(x + w * 0.11, y + h * 0.24, w * 0.1, h * 0.52);
      break;
    case "mw":
      ctx.fillStyle = "#ce1126";
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.33, u * 0.18, Math.PI, 0);
      ctx.fill();
      break;
    case "mt":
      ctx.fillStyle = "#cccccc";
      ctx.fillRect(x + w * 0.08, y + h * 0.08, u * 0.16, u * 0.16);
      break;
    case "ph":
      drawStar(ctx, x + w * 0.18, cy, u * 0.12, u * 0.06, 8, "#fcd116");
      break;
    case "rw":
      ctx.fillStyle = "#fad201";
      ctx.beginPath();
      ctx.arc(x + w * 0.8, y + h * 0.22, u * 0.13, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "sg":
      drawCrescent(ctx, x + w * 0.22, y + h * 0.25, u * 0.14, "#ef3340", "#ffffff");
      drawStar(ctx, x + w * 0.33, y + h * 0.22, u * 0.04, u * 0.016, 5, "#ffffff");
      drawStar(ctx, x + w * 0.39, y + h * 0.3, u * 0.04, u * 0.016, 5, "#ffffff");
      break;
    case "tj":
      ctx.fillStyle = "#f8c300";
      ctx.beginPath();
      ctx.arc(cx, cy + u * 0.02, u * 0.12, Math.PI, 0);
      ctx.fill();
      break;
    case "ve":
      for (let i = 0; i < 8; i++) {
        const a = Math.PI + (i + 0.5) * (Math.PI / 8);
        drawStar(ctx, cx + Math.cos(a) * u * 0.26, cy + u * 0.1 + Math.sin(a) * u * 0.2, u * 0.036, u * 0.015, 5, "#ffffff");
      }
      break;
    case "dragon_white":
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.ellipse(cx, cy, u * 0.22, u * 0.11, -0.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "white_box":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(cx - u * 0.14, cy - u * 0.11, u * 0.28, u * 0.22);
      ctx.fillStyle = "#008751";
      ctx.fillRect(cx - u * 0.06, cy - u * 0.06, u * 0.12, u * 0.12);
      break;
    case "crest_left":
      ctx.fillStyle = "#f1bf00";
      ctx.beginPath();
      ctx.ellipse(x + w * 0.3, cy, u * 0.1, u * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "crest_left_top":
      ctx.fillStyle = "#ffd700";
      ctx.fillRect(x + w * 0.22, y + h * 0.18, u * 0.14, u * 0.18);
      break;
    case "crest_gold_right":
      ctx.fillStyle = "#c99700";
      ctx.beginPath();
      ctx.arc(x + w * 0.75, cy, u * 0.16, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "crest_green":
      ctx.fillStyle = "#009900";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.12, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "crest_brown":
      ctx.fillStyle = "#6c4826";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.13, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "seal_gold":
    case "crest_gold":
      ctx.fillStyle = "#c99700";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.12, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "hat_black":
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(cx, cy - u * 0.12);
      ctx.lineTo(cx + u * 0.11, cy + u * 0.1);
      ctx.lineTo(cx - u * 0.11, cy + u * 0.1);
      ctx.closePath();
      ctx.fill();
      break;
    case "vc":
      ctx.fillStyle = "#009e60";
      for (const [dx, dy] of [[-0.08, -0.04], [0.08, -0.04], [0, 0.08]]) {
        ctx.beginPath();
        ctx.moveTo(cx + dx * u, cy + (dy - 0.07) * u);
        ctx.lineTo(cx + (dx + 0.05) * u, cy + dy * u);
        ctx.lineTo(cx + dx * u, cy + (dy + 0.07) * u);
        ctx.lineTo(cx + (dx - 0.05) * u, cy + dy * u);
        ctx.closePath();
        ctx.fill();
      }
      break;
    default:
      break;
  }
}

export function drawFlag(ctx, flag, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const u = Math.min(w, h);
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;

  switch (flag.type) {
    case "solid":
      ctx.fillStyle = flag.bg;
      ctx.fillRect(x, y, w, h);
      break;
    case "h": {
      const sh = h / flag.s.length;
      flag.s.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(x, y + i * sh, w, sh + 0.6);
      });
      break;
    }
    case "hw": {
      const sum = flag.s.reduce((a, b) => a + b[1], 0);
      let acc = 0;
      flag.s.forEach(([col, wt]) => {
        const sh = (h * wt) / sum;
        ctx.fillStyle = col;
        ctx.fillRect(x, y + acc, w, sh + 0.6);
        acc += sh;
      });
      break;
    }
    case "v": {
      const sw = w / flag.s.length;
      flag.s.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(x + i * sw, y, sw + 0.6, h);
      });
      break;
    }
    case "vw": {
      const sum = flag.s.reduce((a, b) => a + b[1], 0);
      let acc = 0;
      flag.s.forEach(([col, wt]) => {
        const sw = (w * wt) / sum;
        ctx.fillStyle = col;
        ctx.fillRect(x + acc, y, sw + 0.6, h);
        acc += sw;
      });
      break;
    }
    case "disc":
      ctx.fillStyle = flag.bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = flag.fg;
      ctx.beginPath();
      ctx.arc(cx + w * (flag.ox || 0), cy, u * 0.28, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "tri_h": {
      const sh = h / flag.s.length;
      flag.s.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(x, y + i * sh, w, sh + 0.6);
      });
      ctx.fillStyle = flag.tri;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.45, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "nordic":
      ctx.fillStyle = flag.bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = flag.c1;
      ctx.fillRect(x, y + h * 0.42, w, h * 0.16);
      ctx.fillRect(x + w * 0.28, y, w * 0.12, h);
      break;
    case "nordic2":
      ctx.fillStyle = flag.bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = flag.c1;
      ctx.fillRect(x, y + h * 0.37, w, h * 0.26);
      ctx.fillRect(x + w * 0.25, y, w * 0.18, h);
      ctx.fillStyle = flag.c2;
      ctx.fillRect(x, y + h * 0.43, w, h * 0.14);
      ctx.fillRect(x + w * 0.29, y, w * 0.1, h);
      break;
    case "serrated": {
      ctx.fillStyle = flag.c2;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = flag.c1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      const step = h / flag.teeth;
      for (let i = 0; i < flag.teeth; i++) {
        ctx.lineTo(x + w * 0.28, y + i * step);
        ctx.lineTo(x + w * 0.4, y + (i + 0.5) * step);
      }
      ctx.lineTo(x + w * 0.28, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "diag2":
      ctx.fillStyle = flag.c1;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = flag.c2;
      ctx.beginPath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      break;
    case "diag3":
      ctx.fillStyle = flag.c2;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = flag.c1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.72, y);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = flag.c3;
      ctx.beginPath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x + w * 0.28, y + h);
      ctx.closePath();
      ctx.fill();
      break;
    case "union":
      ctx.fillStyle = flag.bg;
      ctx.fillRect(x, y, w, h);
      drawUnionJack(ctx, x, y, w * 0.48, h * 0.5);
      if (flag.stars === "au") {
        drawStar(ctx, x + w * 0.24, y + h * 0.75, u * 0.11, u * 0.045, 7, "#ffffff");
        for (const [sx, sy] of [[0.72, 0.24], [0.62, 0.46], [0.82, 0.42], [0.72, 0.76]]) {
          drawStar(ctx, x + w * sx, y + h * sy, u * 0.06, u * 0.025, 7, "#ffffff");
        }
      } else if (flag.stars === "nz") {
        for (const [sx, sy] of [[0.74, 0.23], [0.63, 0.45], [0.84, 0.42], [0.74, 0.76]]) {
          drawStar(ctx, x + w * sx, y + h * sy, u * 0.065, u * 0.028, 5, "#ffffff");
          drawStar(ctx, x + w * sx, y + h * sy, u * 0.045, u * 0.018, 5, "#cc142b");
        }
      } else if (flag.stars === "tv") {
        for (const [sx, sy] of [[0.55, 0.7], [0.64, 0.6], [0.66, 0.8], [0.74, 0.48], [0.8, 0.7], [0.88, 0.3], [0.9, 0.55]]) {
          drawStar(ctx, x + w * sx, y + h * sy, u * 0.045, u * 0.018, 5, "#ffce00");
        }
      } else {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x + w * 0.68, y + h * 0.34, w * 0.16, h * 0.32);
      }
      break;
    case "stripes_canton": {
      const sh = h / flag.stripes;
      for (let i = 0; i < flag.stripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? flag.c1 : flag.c2;
        ctx.fillRect(x, y + i * sh, w, sh + 0.6);
      }
      const cw = w * 0.44;
      const ch = sh * Math.ceil(flag.stripes / 2);
      ctx.fillStyle = flag.canton;
      ctx.fillRect(x, y, cw, ch);
      if (flag.em === "us_stars") {
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 6; c++) {
            drawStar(ctx, x + cw * ((c + 0.5) / 6), y + ch * ((r + 0.5) / 5), u * 0.032, u * 0.013, 5, "#ffffff");
          }
        }
      } else if (flag.em === "star1") {
        drawStar(ctx, x + cw * 0.5, y + ch * 0.5, u * 0.13, u * 0.05, 5, "#ffffff");
      } else {
        drawCrescent(ctx, x + cw * 0.4, y + ch * 0.5, u * 0.14, flag.canton, "#ffcc00");
        drawStar(ctx, x + cw * 0.62, y + ch * 0.5, u * 0.09, u * 0.035, 14, "#ffcc00");
      }
      break;
    }
    case "gb":
      drawUnionJack(ctx, x, y, w, h);
      break;
    case "gr": {
      const sh = h / 9;
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#0d5eaf" : "#ffffff";
        ctx.fillRect(x, y + i * sh, w, sh + 0.6);
      }
      const cs = sh * 5;
      ctx.fillStyle = "#0d5eaf";
      ctx.fillRect(x, y, cs, cs);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + sh * 2, cs, sh);
      ctx.fillRect(x + sh * 2, y, sh, cs);
      break;
    }
    case "br":
      ctx.fillStyle = "#009c3b";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffdf00";
      ctx.beginPath();
      ctx.moveTo(cx, y + h * 0.14);
      ctx.lineTo(x + w * 0.86, cy);
      ctx.lineTo(cx, y + h * 0.86);
      ctx.lineTo(x + w * 0.14, cy);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#002776";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(1.5, u * 0.04);
      ctx.beginPath();
      ctx.arc(cx - u * 0.04, cy + u * 0.12, u * 0.26, -2.2, -0.8);
      ctx.stroke();
      break;
    case "cn":
      ctx.fillStyle = "#de2910";
      ctx.fillRect(x, y, w, h);
      drawStar(ctx, x + w * 0.18, y + h * 0.26, u * 0.13, u * 0.05, 5, "#ffde00");
      for (const [sx, sy] of [[0.32, 0.12], [0.38, 0.22], [0.38, 0.36], [0.32, 0.46]]) {
        drawStar(ctx, x + w * sx, y + h * sy, u * 0.045, u * 0.018, 5, "#ffde00");
      }
      break;
    case "cl":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w, h * 0.5);
      ctx.fillStyle = "#d52b1e";
      ctx.fillRect(x, y + h * 0.5, w, h * 0.5);
      ctx.fillStyle = "#0039a6";
      ctx.fillRect(x, y, w * 0.34, h * 0.5);
      drawStar(ctx, x + w * 0.17, y + h * 0.25, u * 0.12, u * 0.048, 5, "#ffffff");
      break;
    case "cu": {
      const sh = h / 5;
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#002a8f" : "#ffffff";
        ctx.fillRect(x, y + i * sh, w, sh + 0.6);
      }
      ctx.fillStyle = "#cf142b";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.45, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, x + w * 0.15, cy, u * 0.12, u * 0.048, 5, "#ffffff");
      break;
    }
    case "kr":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#cd2e3a";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.22, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#0047a0";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.22, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = "#cd2e3a";
      ctx.beginPath();
      ctx.arc(cx - u * 0.11, cy, u * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0047a0";
      ctx.beginPath();
      ctx.arc(cx + u * 0.11, cy, u * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = Math.max(2, u * 0.045);
      for (const [bx, by, ang] of [[-0.28, -0.22, -0.6], [0.28, -0.22, 0.6], [-0.28, 0.22, 0.6], [0.28, 0.22, -0.6]]) {
        ctx.save();
        ctx.translate(cx + bx * w, cy + by * h);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(-u * 0.09, -u * 0.05);
        ctx.lineTo(u * 0.09, -u * 0.05);
        ctx.moveTo(-u * 0.09, 0);
        ctx.lineTo(u * 0.09, 0);
        ctx.moveTo(-u * 0.09, u * 0.05);
        ctx.lineTo(u * 0.09, u * 0.05);
        ctx.stroke();
        ctx.restore();
      }
      break;
    case "kp":
      ctx.fillStyle = "#024fa2";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h * 0.16, w, h * 0.68);
      ctx.fillStyle = "#ed1c27";
      ctx.fillRect(x, y + h * 0.2, w, h * 0.6);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x + w * 0.34, cy, u * 0.2, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, x + w * 0.34, cy, u * 0.16, u * 0.065, 5, "#ed1c27");
      break;
    case "il":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#0038b8";
      ctx.fillRect(x, y + h * 0.14, w, h * 0.14);
      ctx.fillRect(x, y + h * 0.72, w, h * 0.14);
      ctx.strokeStyle = "#0038b8";
      ctx.lineWidth = Math.max(1.5, u * 0.035);
      ctx.beginPath();
      ctx.moveTo(cx, cy - u * 0.17);
      ctx.lineTo(cx + u * 0.15, cy + u * 0.09);
      ctx.lineTo(cx - u * 0.15, cy + u * 0.09);
      ctx.closePath();
      ctx.moveTo(cx, cy + u * 0.17);
      ctx.lineTo(cx + u * 0.15, cy - u * 0.09);
      ctx.lineTo(cx - u * 0.15, cy - u * 0.09);
      ctx.closePath();
      ctx.stroke();
      break;
    case "jm":
      ctx.fillStyle = "#009b3a";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(cx, cy);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fed100";
      ctx.lineWidth = u * 0.14;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y + h);
      ctx.moveTo(x + w, y);
      ctx.lineTo(x, y + h);
      ctx.stroke();
      break;
    case "za":
      ctx.fillStyle = "#e03c31";
      ctx.fillRect(x, y, w, h * 0.5);
      ctx.fillStyle = "#001489";
      ctx.fillRect(x, y + h * 0.5, w, h * 0.5);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h * 0.34, w, h * 0.32);
      ctx.fillStyle = "#007749";
      ctx.fillRect(x, y + h * 0.4, w, h * 0.2);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.44, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#007749";
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.08);
      ctx.lineTo(x + w * 0.38, cy);
      ctx.lineTo(x, y + h * 0.92);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffb81c";
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.18);
      ctx.lineTo(x + w * 0.28, cy);
      ctx.lineTo(x, y + h * 0.82);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.24);
      ctx.lineTo(x + w * 0.23, cy);
      ctx.lineTo(x, y + h * 0.76);
      ctx.closePath();
      ctx.fill();
      break;
    case "sc": {
      const pts = [
        ["#003d88", [0, 0, 0.33, 0, 0, 1]],
        ["#fcd856", [0.33, 0, 0.67, 0, 0, 1]],
        ["#d62828", [0.67, 0, 1, 0, 1, 0.33, 0, 1]],
        ["#ffffff", [1, 0.33, 1, 0.67, 0, 1]],
        ["#007a3d", [1, 0.67, 1, 1, 0, 1]],
      ];
      pts.forEach(([col, p]) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(x + p[0] * w, y + p[1] * h);
        for (let i = 2; i < p.length; i += 2) {
          ctx.lineTo(x + p[i] * w, y + p[i + 1] * h);
        }
        ctx.closePath();
        ctx.fill();
      });
      break;
    }
    case "pk":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w * 0.25, h);
      ctx.fillStyle = "#01411c";
      ctx.fillRect(x + w * 0.25, y, w * 0.75, h);
      drawCrescent(ctx, x + w * 0.62, cy, u * 0.24, "#01411c", "#ffffff");
      drawStar(ctx, x + w * 0.71, cy - u * 0.08, u * 0.09, u * 0.036, 5, "#ffffff");
      break;
    case "pt":
      ctx.fillStyle = "#006600";
      ctx.fillRect(x, y, w * 0.4, h);
      ctx.fillStyle = "#ff0000";
      ctx.fillRect(x + w * 0.4, y, w * 0.6, h);
      ctx.fillStyle = "#ffff00";
      ctx.beginPath();
      ctx.arc(x + w * 0.4, cy, u * 0.19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x + w * 0.4 - u * 0.07, cy - u * 0.09, u * 0.14, u * 0.18);
      break;
    case "np":
      ctx.fillStyle = "#111111";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#003893";
      ctx.beginPath();
      ctx.moveTo(x + w * 0.14, y + h * 0.08);
      ctx.lineTo(x + w * 0.78, y + h * 0.5);
      ctx.lineTo(x + w * 0.42, y + h * 0.5);
      ctx.lineTo(x + w * 0.82, y + h * 0.92);
      ctx.lineTo(x + w * 0.14, y + h * 0.92);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#dc143c";
      ctx.beginPath();
      ctx.moveTo(x + w * 0.18, y + h * 0.15);
      ctx.lineTo(x + w * 0.68, y + h * 0.47);
      ctx.lineTo(x + w * 0.34, y + h * 0.47);
      ctx.lineTo(x + w * 0.72, y + h * 0.86);
      ctx.lineTo(x + w * 0.18, y + h * 0.86);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, x + w * 0.34, y + h * 0.71, u * 0.09, u * 0.04, 12, "#ffffff");
      drawCrescent(ctx, x + w * 0.33, y + h * 0.35, u * 0.08, "#dc143c", "#ffffff");
      break;
    case "mk":
      ctx.fillStyle = "#d20000";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffe600";
      for (const [x1, y1, x2, y2] of [[0, 0, 0.14, 0], [0.43, 0, 0.57, 0], [0.86, 0, 1, 0], [1, 0.4, 1, 0.6], [0.86, 1, 1, 1], [0.43, 1, 0.57, 1], [0, 1, 0.14, 1], [0, 0.4, 0, 0.6]]) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x + x1 * w, y + y1 * h);
        ctx.lineTo(x + x2 * w, y + y2 * h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = "#d20000";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe600";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.15, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "ag":
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y, w, h);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.lineTo(cx, y + h);
      ctx.closePath();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = "#111111";
      ctx.fillRect(x, y, w, h * 0.4);
      ctx.fillStyle = "#fcd116";
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.4, u * 0.22, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#0072c6";
      ctx.fillRect(x, y + h * 0.4, w, h * 0.24);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h * 0.64, w, h * 0.36);
      ctx.restore();
      break;
    case "ba":
      ctx.fillStyle = "#002395";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#fecb00";
      ctx.beginPath();
      ctx.moveTo(x + w * 0.26, y);
      ctx.lineTo(x + w * 0.78, y);
      ctx.lineTo(x + w * 0.78, y + h);
      ctx.closePath();
      ctx.fill();
      for (let i = 0; i < 6; i++) {
        drawStar(ctx, x + w * (0.18 + i * 0.095), y + h * (0.1 + i * 0.16), u * 0.055, u * 0.022, 5, "#ffffff");
      }
      break;
    case "bj":
      ctx.fillStyle = "#008751";
      ctx.fillRect(x, y, w * 0.4, h);
      ctx.fillStyle = "#fcd116";
      ctx.fillRect(x + w * 0.4, y, w * 0.6, h * 0.5);
      ctx.fillStyle = "#e8112d";
      ctx.fillRect(x + w * 0.4, y + h * 0.5, w * 0.6, h * 0.5);
      break;
    case "bj_rev":
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y, w * 0.35, h);
      ctx.fillStyle = "#fcd116";
      ctx.fillRect(x + w * 0.35, y, w * 0.65, h * 0.5);
      ctx.fillStyle = "#009e49";
      ctx.fillRect(x + w * 0.35, y + h * 0.5, w * 0.65, h * 0.5);
      drawStar(ctx, x + w * 0.175, cy, u * 0.14, u * 0.055, 5, "#111111");
      break;
    case "mg":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w * 0.34, h);
      ctx.fillStyle = "#fc3d32";
      ctx.fillRect(x + w * 0.34, y, w * 0.66, h * 0.5);
      ctx.fillStyle = "#007e3a";
      ctx.fillRect(x + w * 0.34, y + h * 0.5, w * 0.66, h * 0.5);
      break;
    case "ae":
      ctx.fillStyle = "#ff0000";
      ctx.fillRect(x, y, w * 0.25, h);
      ctx.fillStyle = "#00732f";
      ctx.fillRect(x + w * 0.25, y, w * 0.75, h / 3);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x + w * 0.25, y + h / 3, w * 0.75, h / 3);
      ctx.fillStyle = "#111111";
      ctx.fillRect(x + w * 0.25, y + (h * 2) / 3, w * 0.75, h / 3);
      break;
    case "om":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w, h / 3);
      ctx.fillStyle = "#db161b";
      ctx.fillRect(x, y + h / 3, w, h / 3);
      ctx.fillStyle = "#008000";
      ctx.fillRect(x, y + (h * 2) / 3, w, h / 3);
      ctx.fillStyle = "#db161b";
      ctx.fillRect(x, y, w * 0.28, h);
      drawStar(ctx, x + w * 0.14, y + h * 0.22, u * 0.09, u * 0.04, 4, "#ffffff");
      break;
    case "kw":
      ctx.fillStyle = "#007a3d";
      ctx.fillRect(x, y, w, h / 3);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h / 3, w, h / 3);
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y + (h * 2) / 3, w, h / 3);
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.28, y + h / 3);
      ctx.lineTo(x + w * 0.28, y + (h * 2) / 3);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      break;
    case "cz":
    case "by":
      ctx.fillStyle = "#c8313e";
      ctx.fillRect(x, y, w, h * 0.67);
      ctx.fillStyle = "#4aa657";
      ctx.fillRect(x, y + h * 0.67, w, h * 0.33);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w * 0.12, h);
      ctx.fillStyle = "#c8313e";
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(x + w * 0.03, y + h * (0.04 + i * 0.16), w * 0.06, h * 0.08);
      }
      break;
    case "bz":
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#171696";
      ctx.fillRect(x, y + h * 0.12, w, h * 0.76);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#009900";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.15, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "bi":
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#1eb53a";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(cx, cy);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = u * 0.11;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y + h);
      ctx.moveTo(x + w, y);
      ctx.lineTo(x, y + h);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.24, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx, cy - u * 0.09, u * 0.05, u * 0.02, 6, "#ce1126");
      drawStar(ctx, cx - u * 0.08, cy + u * 0.07, u * 0.05, u * 0.02, 6, "#ce1126");
      drawStar(ctx, cx + u * 0.08, cy + u * 0.07, u * 0.05, u * 0.02, 6, "#ce1126");
      break;
    case "bn":
      ctx.fillStyle = "#f7e017";
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = u * 0.18;
      ctx.beginPath();
      ctx.moveTo(x - w * 0.1, y + h * 0.1);
      ctx.lineTo(x + w * 1.1, y + h * 0.72);
      ctx.stroke();
      ctx.strokeStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(x - w * 0.1, y + h * 0.28);
      ctx.lineTo(x + w * 1.1, y + h * 0.9);
      ctx.stroke();
      ctx.fillStyle = "#cf1126";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.16, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "cv":
      ctx.fillStyle = "#003893";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h * 0.5, w, h * 0.25);
      ctx.fillStyle = "#cf2027";
      ctx.fillRect(x, y + h * 0.58, w, h * 0.09);
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI * 2) / 10;
        drawStar(ctx, x + w * 0.38 + Math.cos(a) * u * 0.22, y + h * 0.62 + Math.sin(a) * u * 0.22, u * 0.04, u * 0.016, 5, "#f7d116");
      }
      break;
    case "cf":
      ["#003082", "#ffffff", "#289728", "#ffce00"].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(x, y + i * (h / 4), w, h / 4 + 0.6);
      });
      ctx.fillStyle = "#d21034";
      ctx.fillRect(x + w * 0.42, y, w * 0.16, h);
      drawStar(ctx, x + w * 0.16, y + h * 0.125, u * 0.075, u * 0.03, 5, "#ffce00");
      break;
    case "km":
      ["#ffd100", "#ffffff", "#ce1126", "#3a75c4"].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(x, y + i * (h / 4), w, h / 4 + 0.6);
      });
      ctx.fillStyle = "#3d8e33";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.46, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      drawCrescent(ctx, x + w * 0.16, cy, u * 0.13, "#3d8e33", "#ffffff");
      break;
    case "cd":
      ctx.fillStyle = "#007fff";
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = "#f7d618";
      ctx.lineWidth = u * 0.26;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      ctx.strokeStyle = "#ce1021";
      ctx.lineWidth = u * 0.16;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      drawStar(ctx, x + w * 0.18, y + h * 0.24, u * 0.14, u * 0.055, 5, "#f7d618");
      break;
    case "dm":
      ctx.fillStyle = "#006b3f";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#fcd116";
      ctx.fillRect(x, y + h * 0.36, w, h * 0.28);
      ctx.fillRect(x + w * 0.4, y, w * 0.2, h);
      ctx.fillStyle = "#111111";
      ctx.fillRect(x, y + h * 0.43, w, h * 0.14);
      ctx.fillRect(x + w * 0.44, y, w * 0.12, h);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h * 0.51, w, h * 0.07);
      ctx.fillRect(x + w * 0.5, y, w * 0.06, h);
      ctx.fillStyle = "#d41c30";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#9461a8";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.1, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "do":
      ctx.fillStyle = "#002d62";
      ctx.fillRect(x, y, w * 0.5, h * 0.5);
      ctx.fillRect(x + w * 0.5, y + h * 0.5, w * 0.5, h * 0.5);
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x + w * 0.5, y, w * 0.5, h * 0.5);
      ctx.fillRect(x, y + h * 0.5, w * 0.5, h * 0.5);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h * 0.4, w, h * 0.2);
      ctx.fillRect(x + w * 0.43, y, w * 0.14, h);
      ctx.fillStyle = "#006600";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.09, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "er":
      ctx.fillStyle = "#12ad2b";
      ctx.fillRect(x, y, w, h * 0.5);
      ctx.fillStyle = "#4189dd";
      ctx.fillRect(x, y + h * 0.5, w, h * 0.5);
      ctx.fillStyle = "#ea0437";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffc726";
      ctx.beginPath();
      ctx.arc(x + w * 0.25, cy, u * 0.14, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "sz":
      ctx.fillStyle = "#3e5eb9";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffd900";
      ctx.fillRect(x, y + h * 0.2, w, h * 0.6);
      ctx.fillStyle = "#b10c0c";
      ctx.fillRect(x, y + h * 0.26, w, h * 0.48);
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.ellipse(cx - u * 0.06, cy, u * 0.14, u * 0.14, 0, Math.PI * 0.5, Math.PI * 1.5);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.ellipse(cx + u * 0.06, cy, u * 0.14, u * 0.14, 0, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.fill();
      break;
    case "ge":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ff0000";
      ctx.fillRect(x, y + h * 0.4, w, h * 0.2);
      ctx.fillRect(x + w * 0.43, y, w * 0.14, h);
      for (const [qx, qy] of [[0.22, 0.2], [0.78, 0.2], [0.22, 0.8], [0.78, 0.8]]) {
        ctx.fillRect(x + w * qx - u * 0.06, y + h * qy - u * 0.02, u * 0.12, u * 0.04);
        ctx.fillRect(x + w * qx - u * 0.02, y + h * qy - u * 0.06, u * 0.04, u * 0.12);
      }
      break;
    case "gd":
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y, w, h);
      ctx.save();
      ctx.beginPath();
      ctx.rect(x + w * 0.1, y + h * 0.14, w * 0.8, h * 0.72);
      ctx.clip();
      ctx.fillStyle = "#007a5e";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#fcd116";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.lineTo(cx, cy);
      ctx.closePath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(cx, cy);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#ce1126";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.14, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx, cy, u * 0.09, u * 0.036, 5, "#fcd116");
      for (let i = 0; i < 3; i++) {
        drawStar(ctx, x + w * (0.28 + i * 0.22), y + h * 0.07, u * 0.045, u * 0.018, 5, "#fcd116");
        drawStar(ctx, x + w * (0.28 + i * 0.22), y + h * 0.93, u * 0.045, u * 0.018, 5, "#fcd116");
      }
      break;
    case "gy":
      ctx.fillStyle = "#009e49";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fcd116";
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.05);
      ctx.lineTo(x + w * 0.9, cy);
      ctx.lineTo(x, y + h * 0.95);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.5, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ce1126";
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.06);
      ctx.lineTo(x + w * 0.42, cy);
      ctx.lineTo(x, y + h * 0.94);
      ctx.closePath();
      ctx.fill();
      break;
    case "ke":
      ctx.fillStyle = "#111111";
      ctx.fillRect(x, y, w, h * 0.3);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h * 0.3, w, h * 0.06);
      ctx.fillStyle = "#bb0000";
      ctx.fillRect(x, y + h * 0.36, w, h * 0.28);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h * 0.64, w, h * 0.06);
      ctx.fillStyle = "#006600";
      ctx.fillRect(x, y + h * 0.7, w, h * 0.3);
      ctx.fillStyle = "#bb0000";
      ctx.beginPath();
      ctx.ellipse(cx, cy, u * 0.12, u * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(1.5, u * 0.03);
      ctx.stroke();
      break;
    case "ki":
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y, w, h * 0.55);
      ctx.fillStyle = "#fcd116";
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.55, u * 0.22, Math.PI, 0);
      ctx.fill();
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#003f87";
        ctx.fillRect(x, y + h * (0.55 + i * 0.075), w, h * 0.08);
      }
      break;
    case "mv":
      ctx.fillStyle = "#d21034";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#007e3a";
      ctx.fillRect(x + w * 0.16, y + h * 0.2, w * 0.68, h * 0.6);
      drawCrescent(ctx, cx + u * 0.02, cy, u * 0.16, "#007e3a", "#ffffff");
      break;
    case "mh":
      ctx.fillStyle = "#003893";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w, y + h * 0.36);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#dd7500";
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w, y + h * 0.18);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, x + w * 0.22, y + h * 0.32, u * 0.18, u * 0.06, 12, "#ffffff");
      break;
    case "me":
      ctx.fillStyle = "#d3ae3b";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#c40308";
      ctx.fillRect(x + w * 0.05, y + h * 0.07, w * 0.9, h * 0.86);
      ctx.fillStyle = "#d3ae3b";
      ctx.beginPath();
      ctx.arc(cx, cy, u * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "mz":
      ["#007168", "#ffffff", "#111111", "#ffffff", "#fce100"].forEach((col, i) => {
        const ys = [0, 0.3, 0.35, 0.65, 0.7][i];
        const hs = [0.3, 0.05, 0.3, 0.05, 0.3][i];
        ctx.fillStyle = col;
        ctx.fillRect(x, y + ys * h, w, hs * h + 0.6);
      });
      ctx.fillStyle = "#d21034";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.42, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, x + w * 0.15, cy, u * 0.13, u * 0.05, 5, "#fce100");
      break;
    case "na":
      ctx.fillStyle = "#003580";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#009543";
      ctx.beginPath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = u * 0.25;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      ctx.strokeStyle = "#d21034";
      ctx.lineWidth = u * 0.16;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      drawStar(ctx, x + w * 0.18, y + h * 0.24, u * 0.13, u * 0.06, 12, "#ffce00");
      break;
    case "nr":
      ctx.fillStyle = "#002b7f";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffc61e";
      ctx.fillRect(x, y + h * 0.45, w, h * 0.1);
      drawStar(ctx, x + w * 0.25, y + h * 0.74, u * 0.13, u * 0.055, 12, "#ffffff");
      break;
    case "pa":
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#da121a";
      ctx.fillRect(x + w * 0.5, y, w * 0.5, h * 0.5);
      ctx.fillStyle = "#072357";
      ctx.fillRect(x, y + h * 0.5, w * 0.5, h * 0.5);
      drawStar(ctx, x + w * 0.25, y + h * 0.25, u * 0.13, u * 0.05, 5, "#072357");
      drawStar(ctx, x + w * 0.75, y + h * 0.75, u * 0.13, u * 0.05, 5, "#da121a");
      break;
    case "pg":
      ctx.fillStyle = "#111111";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ce1126";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fcd116";
      ctx.beginPath();
      ctx.arc(x + w * 0.72, y + h * 0.34, u * 0.16, 0, Math.PI * 2);
      ctx.fill();
      for (const [sx, sy] of [[0.24, 0.5], [0.16, 0.66], [0.32, 0.64], [0.24, 0.82]]) {
        drawStar(ctx, x + w * sx, y + h * sy, u * 0.055, u * 0.022, 5, "#ffffff");
      }
      break;
    case "kn":
      ctx.fillStyle = "#009e49";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ce1126";
      ctx.beginPath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fcd116";
      ctx.lineWidth = u * 0.28;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = u * 0.18;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      drawStar(ctx, x + w * 0.36, y + h * 0.64, u * 0.07, u * 0.028, 5, "#ffffff");
      drawStar(ctx, x + w * 0.64, y + h * 0.36, u * 0.07, u * 0.028, 5, "#ffffff");
      break;
    case "lc":
      ctx.fillStyle = "#66ccff";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(cx, y + h * 0.14);
      ctx.lineTo(x + w * 0.68, y + h * 0.86);
      ctx.lineTo(x + w * 0.32, y + h * 0.86);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(cx, y + h * 0.24);
      ctx.lineTo(x + w * 0.64, y + h * 0.86);
      ctx.lineTo(x + w * 0.36, y + h * 0.86);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fcd116";
      ctx.beginPath();
      ctx.moveTo(cx, y + h * 0.52);
      ctx.lineTo(x + w * 0.68, y + h * 0.86);
      ctx.lineTo(x + w * 0.32, y + h * 0.86);
      ctx.closePath();
      ctx.fill();
      break;
    case "ws":
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#002b7f";
      ctx.fillRect(x, y, w * 0.5, h * 0.5);
      for (const [sx, sy] of [[0.25, 0.14], [0.16, 0.26], [0.34, 0.24], [0.25, 0.38]]) {
        drawStar(ctx, x + w * sx, y + h * sy, u * 0.045, u * 0.018, 5, "#ffffff");
      }
      break;
    case "st":
      ctx.fillStyle = "#12ad2b";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffce00";
      ctx.fillRect(x, y + h * 0.28, w, h * 0.44);
      ctx.fillStyle = "#d21034";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.36, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, x + w * 0.52, cy, u * 0.1, u * 0.04, 5, "#111111");
      drawStar(ctx, x + w * 0.76, cy, u * 0.1, u * 0.04, 5, "#111111");
      break;
    case "sb":
      ctx.fillStyle = "#0051ba";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#215b33";
      ctx.beginPath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fcd116";
      ctx.lineWidth = u * 0.12;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      for (const [sx, sy] of [[0.14, 0.16], [0.28, 0.16], [0.21, 0.27], [0.14, 0.38], [0.28, 0.38]]) {
        drawStar(ctx, x + w * sx, y + h * sy, u * 0.045, u * 0.018, 5, "#ffffff");
      }
      break;
    case "ss":
      ["#111111", "#ffffff", "#da121a", "#ffffff", "#078930"].forEach((col, i) => {
        const ys = [0, 0.3, 0.35, 0.65, 0.7][i];
        const hs = [0.3, 0.05, 0.3, 0.05, 0.3][i];
        ctx.fillStyle = col;
        ctx.fillRect(x, y + ys * h, w, hs * h + 0.6);
      });
      ctx.fillStyle = "#0f47af";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.44, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, x + w * 0.15, cy, u * 0.12, u * 0.048, 5, "#fcdd09");
      break;
    case "lk":
      ctx.fillStyle = "#ffbe29";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#00534e";
      ctx.fillRect(x + w * 0.05, y + h * 0.08, w * 0.13, h * 0.84);
      ctx.fillStyle = "#eb7400";
      ctx.fillRect(x + w * 0.18, y + h * 0.08, w * 0.13, h * 0.84);
      ctx.fillStyle = "#8d153a";
      ctx.fillRect(x + w * 0.35, y + h * 0.08, w * 0.6, h * 0.84);
      ctx.fillStyle = "#ffbe29";
      ctx.beginPath();
      ctx.ellipse(x + w * 0.65, cy, u * 0.16, u * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "tz":
      ctx.fillStyle = "#1eb53a";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#00a3dd";
      ctx.beginPath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fcd116";
      ctx.lineWidth = u * 0.28;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = u * 0.18;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      break;
    case "tl":
      ctx.fillStyle = "#dc241f";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffc726";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.5, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.34, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, x + w * 0.12, cy, u * 0.11, u * 0.045, 5, "#ffffff");
      break;
    case "tg": {
      const sh = h / 5;
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#006a4e" : "#ffce00";
        ctx.fillRect(x, y + i * sh, w, sh + 0.6);
      }
      ctx.fillStyle = "#d21034";
      ctx.fillRect(x, y, w * 0.38, sh * 3);
      drawStar(ctx, x + w * 0.19, y + sh * 1.5, u * 0.14, u * 0.055, 5, "#ffffff");
      break;
    }
    case "to":
      ctx.fillStyle = "#c10000";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w * 0.42, h * 0.5);
      ctx.fillStyle = "#c10000";
      ctx.fillRect(x + w * 0.17, y + h * 0.08, w * 0.08, h * 0.34);
      ctx.fillRect(x + w * 0.1, y + h * 0.2, w * 0.22, h * 0.1);
      break;
    case "tt":
      ctx.fillStyle = "#da1a35";
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = u * 0.26;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y + h);
      ctx.stroke();
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = u * 0.16;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y + h);
      ctx.stroke();
      break;
    case "tm":
      ctx.fillStyle = "#00843d";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#d22630";
      ctx.fillRect(x + w * 0.16, y, w * 0.14, h);
      ctx.fillStyle = "#ffd100";
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(x + w * 0.185, y + h * (0.08 + i * 0.18), w * 0.09, h * 0.1);
      }
      drawCrescent(ctx, x + w * 0.48, y + h * 0.34, u * 0.14, "#00843d", "#ffffff");
      break;
    case "uy": {
      const sh = h / 9;
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#0038a8";
        ctx.fillRect(x, y + i * sh, w, sh + 0.6);
      }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w * 0.38, sh * 5);
      ctx.fillStyle = "#fcd116";
      ctx.beginPath();
      ctx.arc(x + w * 0.19, y + sh * 2.5, u * 0.14, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "uz":
      ctx.fillStyle = "#0099b5";
      ctx.fillRect(x, y, w, h * 0.31);
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y + h * 0.31, w, h * 0.04);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h * 0.35, w, h * 0.3);
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y + h * 0.65, w, h * 0.04);
      ctx.fillStyle = "#1eb53a";
      ctx.fillRect(x, y + h * 0.69, w, h * 0.31);
      drawCrescent(ctx, x + w * 0.15, y + h * 0.16, u * 0.09, "#0099b5", "#ffffff");
      break;
    case "vu":
      ctx.fillStyle = "#d21034";
      ctx.fillRect(x, y, w, h * 0.5);
      ctx.fillStyle = "#009543";
      ctx.fillRect(x, y + h * 0.5, w, h * 0.5);
      ctx.fillStyle = "#111111";
      ctx.fillRect(x, y + h * 0.42, w, h * 0.16);
      ctx.fillStyle = "#fdce12";
      ctx.fillRect(x, y + h * 0.46, w, h * 0.08);
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.42, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fdce12";
      ctx.lineWidth = Math.max(1.5, u * 0.04);
      ctx.beginPath();
      ctx.arc(x + w * 0.15, cy, u * 0.1, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case "zm":
      ctx.fillStyle = "#198a00";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#de2010";
      ctx.fillRect(x + w * 0.66, y + h * 0.4, w * 0.113, h * 0.6);
      ctx.fillStyle = "#111111";
      ctx.fillRect(x + w * 0.773, y + h * 0.4, w * 0.113, h * 0.6);
      ctx.fillStyle = "#ef7d00";
      ctx.fillRect(x + w * 0.886, y + h * 0.4, w * 0.114, h * 0.6);
      ctx.fillStyle = "#ef7d00";
      ctx.beginPath();
      ctx.arc(x + w * 0.83, y + h * 0.22, u * 0.1, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "zw":
      ["#319208", "#ffd200", "#de2010", "#111111", "#de2010", "#ffd200", "#319208"].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(x, y + (i * h) / 7, w, h / 7 + 0.6);
      });
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.4, cy);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.06);
      ctx.lineTo(x + w * 0.35, cy);
      ctx.lineTo(x, y + h * 0.94);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, x + w * 0.13, cy, u * 0.12, u * 0.05, 5, "#de2010");
      break;
    default:
      ctx.fillStyle = "#333333";
      ctx.fillRect(x, y, w, h);
      break;
  }

  if (flag.em) {
    drawEmblem(ctx, flag.em, x, y, w, h);
  }
  ctx.restore();
}

export function createFlagsAtlasTexture() {
  const cols = 15;
  const rows = 13;
  const width = 2048;
  const height = 1248;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, width, height);

  const cellW = width / cols;
  const cellH = height / rows;
  const pad = 2;

  for (let i = 0; i < WORLD_FLAGS.length; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = col * cellW + pad;
    const y = row * cellH + pad;
    const w = cellW - pad * 2;
    const h = cellH - pad * 2;
    drawFlag(ctx, WORLD_FLAGS[i], x, y, w, h);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  return {
    texture,
    cols,
    rows,
    count: WORLD_FLAGS.length,
    padU: pad / width,
    padV: pad / height,
  };
}
