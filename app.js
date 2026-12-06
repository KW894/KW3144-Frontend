console.log("Javascript is connected")

const{createApp} = Vue

const myApp = createApp({
    data() {
        return {
            sitename: "4 O'Clock Club",

            activeSection: "",

            displayCart: false,

            lessons:[],

            cart:[],

            sortBy: "subject",
            sortOrder: "asc",

            search: "",

            customer: {
                name: "",
                phone: ""
            },

            searchResults: null,

     
     }

 },
    methods: {
    showSection(section){
        this.activeSection = section
        this.displayCart = false
    },
 
    addToCart(lesson) {
        this.cart.push(lesson.id)
        lesson.availability = lesson.availability - 1
    },
    
    canAddToCart(lesson) {
        return lesson.availability > 0

    },

    toggleCart() {
        this.displayCart = !this.displayCart
        this.activeSection = "lessons"
    },
    
    cartItemCount(id) {
        let count = 0

        for (let i = 0; i < this.cart.length; i++ ) {
            if (this.cart[i] === id) {
                count = count + 1 
            }
        }
        return count 
    },

    removeFromCart(lesson) {
            let index = this.cart.indexOf(lesson.id)
            if(index !== -1) {
                this.cart.splice(index, 1)
                lesson.availability = lesson.availability + 1
            }
        },

        async submitOrder() {
            let orderData = {
                name: this.customer.name,
                phone: this.customer.phone,
                cart: this.cart,
                spaces: this.cart.length
            };
            const url = "https://m01012141-backend.onrender.com/orders/";
            let response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(orderData)
            });

            if(!response.ok) {
                alert("Order could not be saved. Please try again.")
                return;
            }
                 for (let lesson of this.lessons) {
                if (this.cartItemCount(lesson.id) > 0) {
                    let updated = await this.updateLesson(lesson)

                    if (!updated) {
                        
                        return;
                    }
                }}


            alert("Your lessons have been confirmed!")
            this.cart = []
            this.customer.name = ""
            this.customer.phone = ""

        },

        async updateLesson(lesson) {
            let updateBody = {
                availability: lesson.availability};
                const url = "https://m01012141-backend.onrender.com/lessons/" + lesson._id;
                const option ={
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updateBody)
                };

                let response = await fetch(url, option);
                if(!response.ok) {
                    alert("Lesson could not be updated. Please try again.")
                    return false;
                }
                return true;
            },

        async fetchData() {
            const url = "https://m01012141-backend.onrender.com/lessons/";
            let response = await (fetch(url));
            this.lessons = await response.json()
        },

        async searchLessons() {
            const url = "https://m01012141-backend.onrender.com/search?q="
            + encodeURIComponent(this.search);
            let response = await fetch(url);
            this.searchResults = await response.json();
            this.showSection("lessons");

    },

},

    created() {
        this.fetchData()
    },



    computed:{

        numberOfItems() {
            return this.cart.length
        },

        totalPrice() {
            let total = 0
            for(let i = 0; i < this.lessons.length; i ++) {
                let lesson = this.lessons[i]
                total= total + (lesson.price * this.cartItemCount(lesson.id))
            }

            return total
        },

        sortedLessons() {
            let sortBy = this.sortBy
            let sortOrder = this.sortOrder

            function compare(a,b) {
            if (sortOrder === "asc") {
                if(a[sortBy] > b[sortBy]) return 1
                if(a[sortBy] < b[sortBy]) return -1
            } else {
                if(a[sortBy] > b[sortBy]) return -1
                if(a[sortBy] < b[sortBy]) return 1
            }

                return 0
        }

            return this.filteredLessons.slice().sort(compare)
    },

        canCheckout() {
            return /^[A-Za-z]+( [A-Za-z]+)*$/ .test (this.customer.name)
             && /^[0-9]+$/ .test (this.customer.phone)
             && this.cart.length > 0
        },

        filteredLessons() {
            if (this.searchResults === null) {
                return this.lessons;
            }
            return this.lessons.filter(lesson => {
                return this.searchResults.some(result => result.id === lesson.id);
            });
        },
    }

   

 
})
myApp.mount('#app')
