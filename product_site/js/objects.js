// objects for conditions choice
var LavaHot = 
{
    localPrice: 1000,
    localimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        // I had to google this part too cause I got stuck
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal + this.localPrice);
    }

};

var Sunny =
{
    localPrice: 400,
    localimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal + this.localPrice);
    }

};

var PartlyCloudy = 
{
    localPrice: 300,
    localimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal + this.localPrice);
    }

};

var Cloudy = 
{
    localPrice: 300,
    localimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal + this.localPrice);
    }

};

var Raining =
{
    localPrice: 400,
    localimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal + this.localPrice);
    }

};

var Hurricane =
{
    localPrice: 700,
    localimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal + this.localPrice);
    }

};

var Tornado =
{
    localPrice: 1000,
    localimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal + this.localPrice);
    }

};

var Snowy =
{
    localPrice: 500,
    localimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal + this.localPrice);
    }

};

var Hail =
{
    localPrice: 1000,
    localimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal + this.localPrice);
    }

};

// this is now for the objects for accomodations choice\\
var LuxuryHotel = 
{
    priceMultiplier: 5,
    placeimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal * this.priceMultiplier); 
    }
};

var SpaceVessel =
{
    priceMultiplier: 4,
    placeimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal * this.priceMultiplier); 
    }
};

var CommonLivingQuarters =
{
    priceMultiplier: 2,
    placeimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal * this.priceMultiplier); 
    }
};

var Volcano =
 {
    priceMultiplier: 4,
    placeimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal * this.priceMultiplier); 
    }
};

var Cave =
{
    priceMultiplier: 2,
    placeimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal * this.priceMultiplier); 
    }
};

var OutdoorCabin = 
{
    priceMultiplier: 3,
    placeimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal * this.priceMultiplier); 
    }
};

var UnderwaterReef = 
{
    priceMultiplier: 4,
    placeimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal * this.priceMultiplier); 
    }
};

var TrashHeap =
{
    priceMultiplier: 1,
    placeimage: "",

    addPrice: function(localPrice)
    {
        const FinalPrice = document.getElementById("pricepicked");
        const currentTotal = Number(FinalPrice.textContent.replace("$", "")) || 0;
        FinalPrice.textContent = "$" + (currentTotal * this.priceMultiplier); 
    }
};