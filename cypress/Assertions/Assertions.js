class Assertions {

    // check element visibility 
    checkElementIsVisible(selector){
        return cy.get(selector).should("be.visible")
    }

}


export default new Assertions