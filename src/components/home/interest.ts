// Pre-select a product or service in the homepage quote form.
export function setInterest(option: string) {
  const select = document.getElementById("quote-interest") as HTMLSelectElement | null;
  if (select) select.value = option;
}
