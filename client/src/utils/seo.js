export function setPageMeta(title, description) {
  document.title = title ? `${title} | VS AGRI TECH` : "VS AGRI TECH Pvt. Ltd.";

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription && description) {
    metaDescription.setAttribute("content", description);
  }
}
