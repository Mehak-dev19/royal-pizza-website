const client = new Appwrite.Client();
const databases = new Appwrite.Databases(client);
const account = new Appwrite.Account(client);

client
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject("698e540d00070701e97f"); // your project ID

const DATABASE_ID = "menuDB"; // replace with your DB ID
const COLLECTION_ID = "menuItems"; // replace with your collection ID

// ADD ITEM
document.getElementById("addItemForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("itemName").value;
  const category = document.getElementById("category").value;
  const price = document.getElementById("price").value;
  const description = document.getElementById("description").value;

  try {
    await databases.createDocument(
      DATABASE_ID,
      COLLECTION_ID,
      Appwrite.ID.unique(),
      {
        name,
        category,
        price,
        description,
      },
    );

    alert("Item Added Successfully!");
    location.reload();
  } catch (error) {
    alert(error.message);
  }
});

// FETCH ITEMS
async function loadItems() {
  try {
    const response = await databases.listDocuments(DATABASE_ID, COLLECTION_ID);

    const menuList = document.getElementById("menuList");
    menuList.innerHTML = "";

    response.documents.forEach((doc) => {
      menuList.innerHTML += `
        <div class="menu-item-row">
          <div>
            <strong>${doc.name}</strong> 
            (${doc.category}) - $${doc.price}
          </div>
          <button class="delete-btn" onclick="deleteItem('${doc.$id}')">
            Delete
          </button>
        </div>
      `;
    });
  } catch (error) {
    console.log(error);
  }
}

loadItems();

// DELETE ITEM
async function deleteItem(id) {
  await databases.deleteDocument(DATABASE_ID, COLLECTION_ID, id);
  location.reload();
}

// LOGOUT
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await account.deleteSession("current");
  window.location.href = "auth.html";
});
