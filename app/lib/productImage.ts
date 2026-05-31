const CATEGORY_STYLES: Record<string, { bg: string; accent: string; emoji: string }> = {
  Dairy:        { bg: "#EBF5FB", accent: "#2E86C1", emoji: "🥛" },
  Cereals:      { bg: "#FEF9E7", accent: "#D4AC0D", emoji: "🥣" },
  Snacks:       { bg: "#FDEDEC", accent: "#C0392B", emoji: "🍟" },
  Biscuits:     { bg: "#FDF2E9", accent: "#CA6F1E", emoji: "🍪" },
  Chocolates:   { bg: "#F9EBEA", accent: "#922B21", emoji: "🍫" },
  Beverages:    { bg: "#EBF5FB", accent: "#1A5276", emoji: "🧃" },
  Noodles:      { bg: "#FEF9E7", accent: "#9A7D0A", emoji: "🍜" },
  Oil:          { bg: "#FFFDE7", accent: "#F57F17", emoji: "🫙" },
  Spices:       { bg: "#FCF3CF", accent: "#B7950B", emoji: "🌶️" },
  Rice:         { bg: "#F9F9F9", accent: "#626567", emoji: "🍚" },
  Atta:         { bg: "#FDF6E3", accent: "#A04000", emoji: "🌾" },
  Dal:          { bg: "#FEF5E7", accent: "#D35400", emoji: "🫘" },
  "Personal Care": { bg: "#EBF5FB", accent: "#154360", emoji: "🧴" },
  Household:    { bg: "#E8F8F5", accent: "#148F77", emoji: "🧹" },
  Bakery:       { bg: "#FDFEFE", accent: "#5D6D7E", emoji: "🍞" },
  Vegetables:   { bg: "#EAFAF1", accent: "#1E8449", emoji: "🥦" },
  Fruits:       { bg: "#FEF9E7", accent: "#B7950B", emoji: "🍎" },
  Frozen:       { bg: "#EBF5FB", accent: "#2471A3", emoji: "🧊" },
  Condiments:   { bg: "#FDEDEC", accent: "#A93226", emoji: "🫙" },
  Staples:      { bg: "#F2F3F4", accent: "#424949", emoji: "🧂" },
  Eggs:         { bg: "#FFFDE7", accent: "#F39C12", emoji: "🥚" },
  Baby:         { bg: "#FDF2E9", accent: "#E67E22", emoji: "👶" },
  Namkeen:      { bg: "#FDEBD0", accent: "#CA6F1E", emoji: "🥜" },
  Tea:          { bg: "#FEF9E7", accent: "#7D6608", emoji: "🍵" },
  Health:       { bg: "#E9F7EF", accent: "#196F3D", emoji: "💪" },
};

const DEFAULT_STYLE = { bg: "#F4F6F7", accent: "#5D6D7E", emoji: "🛒" };

export function getProductImageSvg(brand: string, category: string): string {
  const style = CATEGORY_STYLES[category] ?? DEFAULT_STYLE;
  const initial = brand.charAt(0).toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="12" fill="${style.bg}"/>
    <text x="60" y="52" font-family="Arial,sans-serif" font-size="36" text-anchor="middle" dominant-baseline="middle">${style.emoji}</text>
    <rect x="8" y="78" width="104" height="30" rx="6" fill="${style.accent}" opacity="0.12"/>
    <text x="60" y="97" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="${style.accent}" text-anchor="middle" dominant-baseline="middle">${initial}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
