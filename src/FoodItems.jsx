function foodItems  (){
          let foodItems = [
                    "Salad","Milk","Fish"
          ];
          return(
                    <>
                    <ul>
                              {foodItems.map((item)=>
                              <li>{item}</li>)}

                    </ul>
                    </>
          )
}
export default foodItems;