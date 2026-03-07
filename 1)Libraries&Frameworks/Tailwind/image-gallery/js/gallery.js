// Array of gallery image data
const galleryImages = [
  { src: "images/image1.jpg", title: "Hair Styling", likes: 245, shares: 35 },
  { src: "images/image2.jpg", title: "Old Window Interior", likes: 312, shares: 21 },
  { src: "images/image3.jpg", title: "Modern Architecture", likes: 198, shares: 44 },
  { src: "images/image4.jpg", title: "Aerial Desert View", likes: 410, shares: 29 },
  { src: "images/image5.jpg", title: "City Apartment Buildings", likes: 157, shares: 53 },
  { src: "images/image6.jpg", title: "Stone Wall with Door", likes: 289, shares: 38 },
];

export function renderGallery() {
  const galleryContainer = document.getElementById("galleryContainer");
  if (!galleryContainer) return;
  galleryContainer.innerHTML = "";
  galleryImages.forEach((img) => {
    const item = document.createElement("div");
    item.className = "relative group";
    item.innerHTML = `
      <img src="${img.src}" alt="" class="w-72" />
      <div class="absolute bottom-0 left-0 right-0 p-2 px-4 text-white duration-500 bg-black opacity-0 group-hover:opacity-100 bg-opacity-40">
        <div class="flex justify-between w-full">
          <div class="font-normal">
            <p class="text-sm">${img.title}</p>
            <p class="text-xs">${img.likes} likes - ${img.shares} Shares</p>
          </div>
          <div class="flex items-center">
            <img src="images/bookmark.svg" alt="bookmark" />
          </div>
        </div>
      </div>
    `;
    galleryContainer.appendChild(item);
  });
}

// Export galleryImages for potential use elsewhere
export { galleryImages };
