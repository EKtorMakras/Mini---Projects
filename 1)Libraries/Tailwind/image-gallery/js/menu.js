// Menu items data
const menuItems = [
  { text: "Vector", href: "#" },
  { text: "Illustrations", href: "#" },
  { text: "Images", href: "#" },
  { text: "Icons", href: "#" },
  // Add more menu items as needed in the future
];

// Function to generate menu items
export function generateMenuItems() {
  const menuContainer = document.getElementById("menuContainer");
  if (!menuContainer) return;

  // Clear any existing menu items
  menuContainer.innerHTML = "";

  // Create and append each menu item
  menuItems.forEach((item) => {
    const menuItem = document.createElement("div");
    menuItem.className = "group";

    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = item.text;

    const underline = document.createElement("div");
    underline.className = "mx-2 mt-2 duration-500 border-b-2 opacity-0 border-black group-hover:opacity-100";

    menuItem.appendChild(link);
    menuItem.appendChild(underline);
    menuContainer.appendChild(menuItem);
  });
}

// Export menu items for potential use in other modules
export { menuItems };
