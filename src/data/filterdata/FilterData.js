export const color = [
    "White",
    "Black",
    "Red",
    "Blue",
    "Green",
    "Yellow",
    "Pink",
    "Purple",
    "Orange",
    "Brown",
    "Gray"
]

export const filters = [
    {
        id:"color",
        name:"Color",
        options:[
            {value:"White", label:"White"},
            {value:"Black", label:"Black"},
            {value:"Red", label:"Red"},
            {value:"Blue", label:"Blue"},
            {value:"Green", label:"Green"},
            {value:"Yellow", label:"Yellow"},
            {value:"Pink", label:"Pink"},
            {value:"Purple", label:"Purple"},
            {value:"Orange", label:"Orange"},
            {value:"Brown", label:"Brown"},
            {value:"Gray", label:"Gray"},
        ]
    },
    {
        id:"size",
        name:"Size",
        options:[
            {value:"S", label:"S"}, 
            {value:"M", label:"M"},
            {value:"L", label:"L"},
        ]
    },

];

export const singleFilter = [
    {
        id:"price",
        name:"Price",
        options:[
            {value:"159-399", label:"₹159 - ₹399"},
            {value:"399-999", label:"₹399 - ₹999"},
            {value:"999-1999", label:"₹999 - ₹1999"},
            {value:"1999-2999", label:"₹1999 - ₹2999"},
            {value:"2999-3999", label:"₹2999 - ₹3999"},
            {value:"3999-4999", label:"₹3999 - ₹4999"},
        ]
    },
    {
        id:"discount",
        name:"Discount",
        options:[
            {value:"10", label:"10% And Above"},
            {value:"20", label:"20% And Above"},
            {value:"30", label:"30% And Above"},
            {value:"40", label:"40% And Above"},
            {value:"50", label:"50% And Above"},
            {value:"60", label:"60% And Above"},
            {value:"70", label:"70% And Above"},
            {value:"80", label:"80% And Above"},
        ]   
    },
    {
        id:"stock",
        name:"Availability",
        options:[
            {value:"in_Stock", label:"In Stock"},
            {value:"out_Of_Stock", label:"Out of Stock"},
        ]
    }
]