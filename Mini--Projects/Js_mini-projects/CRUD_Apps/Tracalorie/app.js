//$ ========== Storage Controller ==========  //

const storageCtrl = (function () {

  //@ ====== Public methods ====== //
  return {

    storeItemInStorage(item) {
      let items;
        console.log(localStorage.getItem('items'))
      // Check if any items in ls
      if (!localStorage.getItem('items')) {

        items = []

        // Push new item
        items.push(item)

        // Set items to ls
        localStorage.setItem('items', JSON.stringify(items))
      }
      else {
        items = JSON.parse(localStorage.getItem('items'))

        // push the new item
        items.push(item)

        // Reset ls
        localStorage.setItem('items', JSON.stringify(items))
      }
    },


    getItemsFromStorage() {
      let items;

      if (!localStorage.getItem('items')) {
        items = [];
      }

      else {
        items = JSON.parse(localStorage.getItem('items'))
      }

      return items;
    },


    updateItemStorage(updatedItem) {
      let items = this.getItemsFromStorage()

      items.forEach((item,index)=> {
        if (updatedItem.id === item.id) {
          items.splice(index,1,updatedItem)
        }
      })

      localStorage.setItem('items', JSON.stringify(items))
    },


    deleteItemFromStorage(id) {
      let items = this.getItemsFromStorage()

      items.forEach((item,index)=> {
        if (id === item.id) {
          items.splice(index,1)
        }
      })

      localStorage.setItem('items', JSON.stringify(items))
    },


    clearItemsFromStorage() {
      localStorage.removeItem('items')
    }
  }
})()


//$ ========== Item Controller ==========  //

const itemCtrl = (function () {
  

//@ ====== Item Constructor ====== //
  const item = function (id, name, calories){
    this.id = id
    this.name = name
    this.calories = calories
  }


//@ ====== Data ====== //
  const data = {
    items: storageCtrl.getItemsFromStorage(),
    currentItem: null,
    totalCalories: 0
  }


  //@ ====== Public methods ====== //
  return {

    logData () {
      return data
    },


    getItems() {
      return data.items
    },


    addItem(name, calories){
      
      // Create id
      let id;
      
      if (data.items.length > 0) {
        id = data.items[data.items.length - 1].id + 1
      } else {
        id = 0
      }


      // Calories to number 
      calories = parseInt(calories)

      // Create new item
      const newItem = new item(id,name,calories)

      // Push it into items arr
      data.items.push(newItem)

      return newItem
    },


    updateItem(name, calories) {
      
      calories = parseInt(calories)

      let found = null

      data.items.forEach(item => {
        if (item.id === data.currentItem.id) {
          item.name = name
          item.calories = calories
          found = item
        }
      })

      return found
    },


    getItemById(id){
      
      let found = null

      // Loop through items
      data.items.forEach(item => {
        if (item.id === id) {
          found = item
        }
      })

      return found
    },


    getCurrentItem(){
      return data.currentItem
    },


    setCurrentItem(item) {
      data.currentItem = item
    },


    deleteItem(id) {
      
      // Get ids
      const ids = data.items.map(item => item.id)

      // Get index
      const index = ids.indexOf(id)

      // Remove item
      data.items.splice(index,1)
    },


    clearAllItems(){
      data.items = []
    },


    getTotalCalories(){
      
      let total = 0

      data.items.forEach(item =>{
        total += item.calories
      })

      data.totalCalories = total

      return data.totalCalories
    }
  }
})();



//$ ========== UI Controller ==========  //

const UICtrl = (function (){
  
  //@ ====== UI Selectors ====== //
  const UISelectors = {
    itemList: '#item-list',
    listItems: '#item-list li',
    addBtn: '.add-btn',
    updateBtn: '.update-btn',
    deleteBtn: '.delete-btn',
    backBtn: '.back-btn',
    clearBtn: '.clear-btn',
    itemNameInput: '#item-name',
    itemCaloriesInput: '#item-calories',
    totalCalories: '.total-calories'
  }


  //@ ====== Public methods ====== //
  return {

    populateItemList(items){
      
      let html = ''

      items.forEach(item => {
        html += `
        <li class="collection-item" id="item-${item.id}">
        <strong>${item.name}: </strong> <em>${item.calories} Calories</em>
        <a href="#" class="secondary-content">
          <i class="edit-item fa fa-pencil"></i>
        </a>
      </li>`        
      });

      // Insert list items
      document.querySelector(UISelectors.itemList).innerHTML = html
    },
    

    getItemInput(){
      return {
        name: document.querySelector(UISelectors.itemNameInput).value,
        calories: document.querySelector(UISelectors.itemCaloriesInput).value
      }
    },


    getSelectors(){
      return UISelectors;
    },


    addListItem(item){
      
      // Show List
      document.querySelector(UISelectors.itemList).style.display = 'block'
      
      // Create li element
      const li = document.createElement('li')

      // Add class
      li.className = 'collection-item'

      // Add id
      li.id = `item-${item.id}`

      // Add Html
      li.innerHTML = `<strong>${item.name}: </strong> <em>${item.calories} Calories</em>
      <a href="#" class="secondary-content">
        <i class="edit-item fa fa-pencil"></i>
      </a>`

      // Append li
      document.querySelector(UISelectors.itemList).insertAdjacentElement('beforeend',li)
    },


    updateListItem(item) {
      
      let listItems = document.querySelectorAll(UISelectors.listItems);

      listItems = [...listItems]

      listItems.forEach(listItem =>{
        
        const itemId = listItem.id
        
        if (itemId === `item-${item.id}`) {
         
          document.querySelector(`#${itemId}`).innerHTML =
          `<strong>${item.name}: </strong> <em>${item.calories} Calories</em>
          <a href="#" class="secondary-content">
            <i class="edit-item fa fa-pencil"></i>
          </a>`;
        }
      })
    },


    deleteListItem(id) {
      
      const itemId = `#item-${id}`

      const item = document.querySelector(itemId);

      item.remove(  )
    },


    addItemToForm(){
      
      const item = itemCtrl.getCurrentItem()
      
      document.querySelector(UISelectors.itemNameInput).value = item.name
      document.querySelector(UISelectors.itemCaloriesInput).value = item.calories

      UICtrl.showEditState()
    },


    clearFields() {
      document.querySelector(UISelectors.itemNameInput).value = ''
      document.querySelector(UISelectors.itemCaloriesInput).value = ''
    },


    removeAllItems(){
      
      let listItems = document.querySelectorAll(UISelectors.listItems );

      listItems = [...listItems]

      listItems.forEach(item => item.remove())
    },


    hideList(){
      document.querySelector(UISelectors.itemList).style.display = 'none'
    },


    showTotalCalories(totalCalories){
      document.querySelector(UISelectors.totalCalories).textContent = totalCalories;
    },


    showEditState(){

      document.querySelector(UISelectors.updateBtn).style.display = 'inline'
      document.querySelector(UISelectors.deleteBtn).style.display = 'inline'
      document.querySelector(UISelectors.backBtn).style.display = 'inline'
      document.querySelector(UISelectors.addBtn).style.display = 'none'
    },


    clearEditState(){
      
      UICtrl.clearFields()

      document.querySelector(UISelectors.updateBtn).style.display = 'none'
      document.querySelector(UISelectors.deleteBtn).style.display = 'none'
      document.querySelector(UISelectors.backBtn).style.display = 'none'
      document.querySelector(UISelectors.addBtn).style.display = 'inline'
    }
  }
  
})();



//$ ========== App Controller ==========  //

const App = (function (itemCtrl,storageCtrl,UICtrl){
  
  //@ ====== Load event listeners ====== //
  const loadEventListeners = function (){
    
    // Get Selectors
    const UISelectors = UICtrl.getSelectors()

    // Add Item Event
    document.querySelector(UISelectors.addBtn).addEventListener('click',itemAddSubmit)

    // Disable Submit on Enter
    document.addEventListener('keypress', (evt) =>{
    
      if (evt.keyCode === 13) {
        evt.preventDefault()
        return false
      }
    })

    // Edit Icon Click Event
    document.querySelector(UISelectors.itemList).addEventListener('click',itemEditClick)


    // Update Item Event
    document.querySelector(UISelectors.updateBtn).addEventListener('click',itemUpdateSubmit)


    // Delete Item Event
    document.querySelector(UISelectors.deleteBtn).addEventListener('click',itemDeleteSubmit)


    // Back Button Event
    document.querySelector(UISelectors.backBtn).addEventListener('click',backBtnSubmit)


    // Clear  Button Event
    document.querySelector(UISelectors.clearBtn).addEventListener('click',clearAllItemsSubmit)
  }



  //@ ====== Event Functions ====== //

  function itemAddSubmit(evt){
    
      evt.preventDefault();
      
      // Get form input
      const input = UICtrl.getItemInput()
      
      // Validate Input
      if (input.name !== '' && input.calories !== '') {
        
      // Add Item
      const newItem = itemCtrl.addItem(input.name, input.calories)
      UICtrl.addListItem(newItem)

      // Get total calories
      const totalCalories = itemCtrl.getTotalCalories()
        
      // Add total calories to UI
      UICtrl.showTotalCalories(totalCalories)
        
      // Add item to local storage
      storageCtrl.storeItemInStorage(newItem)

      // Clear Fields
      UICtrl.clearFields()
    }
  }


  function itemEditClick(evt) {
    
    evt.preventDefault()

    if (evt.target.classList.contains('edit-item')) {
      const selectedItem = evt.target.closest('.collection-item')
      const itemId = selectedItem.id
     
      // Break  into an array
      const listIdArr = itemId.split('-')
      

      // Get the actual id
      const id = parseInt(listIdArr[1])

      // Get item
      const itemToEdit = itemCtrl.getItemById(id)

      // Set current Item
      itemCtrl.setCurrentItem(itemToEdit)

      // Add item to form
      UICtrl.addItemToForm()
    }

  }


  function itemUpdateSubmit(evt){
    
    evt.preventDefault()

    // Get item input 
    const input = UICtrl.getItemInput()

    // UpdateItem
    const updatedItem = itemCtrl.updateItem(input.name,input.calories)

    // Update the UI
    UICtrl.updateListItem(updatedItem)

    // Get total calories
    const totalCalories = itemCtrl.getTotalCalories()
        
    // Add total calories to UI
    UICtrl.showTotalCalories(totalCalories)

    // Update Ls
    storageCtrl.updateItemStorage(updatedItem)

    // Clear Edit State
    UICtrl.clearEditState()
  }


  function itemDeleteSubmit(evt){
    
    evt.preventDefault()


    // Get current item
    const currentItem = itemCtrl.getCurrentItem()

    // Delete from data structure
    itemCtrl.deleteItem(currentItem.id)

    // Delete from UI
    UICtrl.deleteListItem(currentItem.id)

    // Get total calories
    const totalCalories = itemCtrl.getTotalCalories()

    // Delete from Ls
    storageCtrl.deleteItemFromStorage(currentItem.id)
        
    // Add total calories to UI
    UICtrl.showTotalCalories(totalCalories)

    // Clear Edit State
    UICtrl.clearEditState()
  }


  function backBtnSubmit() {
    UICtrl.clearEditState()
  }


  function clearAllItemsSubmit(){
    
    // Delete all items from data structure
    itemCtrl.clearAllItems()

    // Delete all items from UI
    UICtrl.removeAllItems()

    // Clear From Ls
    storageCtrl.clearItemsFromStorage()

    // Get total calories
    const totalCalories = itemCtrl.getTotalCalories()
        
    // Add total calories to UI
    UICtrl.showTotalCalories(totalCalories)

    // Hide the list
    UICtrl.hideList()
  }


  //@ ====== Public Methods ====== //
  return {
    init: function () {
      
      // Set initial state
      UICtrl.clearEditState()

      // Fetch Items from data structure
      const items = itemCtrl.getItems()

      // Check if any items
      if (items.length === 0) {
        UICtrl.hideList()
      }
      else {
        // Populate list with items
        UICtrl.populateItemList(items)
      }
      

      // Get total calories
      const totalCalories = itemCtrl.getTotalCalories()
        
      // Add total calories to UI
      UICtrl.showTotalCalories(totalCalories)

      // Load Event Listeners
      loadEventListeners()
    }
  }

})(itemCtrl,storageCtrl,UICtrl);



// Initialize App
App.init()