const Tracker = [
  {
    description: "Pain" ,
    date:"2025-12-01",
    categorie:"Alimentation",
    montant: 1.000  },
  {
    description:"Taxi",
    date:"2025-12-03" ,
    categorie:"Transport" ,
    montant : 7.000  },
    {
    description:"Café",
    date:"2025-12-04",
    categorie:"Boissons",
    montant : 4.000},
  {
    description: "Facture STEG",
    date: "2025-12-05" ,
    categorie:"Bills" ,
    montant: 135.500  },
  {
    id: 9,
    description:  "T-shirt" ,
    date: "2025-12-07" ,
    categorie: "Shopping" ,
    montant : 35.000  },
  {
    description:"Don association",
    date:"2025-12-08",
    categorie: "Other",
    montant : 10.000  },
  {
    id: 12,
    description: "Recharge Ligne Téléphone",
    date:"2025-12-08",
    categorie:"Other" ,
    montant: 5.000, 
  }
];


let trackerForm = document.querySelector("#expenseForm")


let descriptioninput = document.querySelector('#description')
let amountinput = document.querySelector('#amount')
let categoryinput = document.querySelector('#category')
let dateinput = document.querySelector('#date')
let Otherinput = document.querySelector('#Other')
let totalExpensesinput = document.querySelector('#totalExpenses')
let countExpensesinput = document.querySelector('#countExpenses')
let list = document.querySelector('#expenseList')
let categorystats = document.querySelector('#stats')



trackerForm.addEventListener('submit',function(){
    let expense = {
        description : descriptioninput.value ,
        category : categoryinput.value ,
        amount : amountinput.value,
        date : dateinput.value,
    }
    Tracker.push(expense)
})

console.log (Tracker)