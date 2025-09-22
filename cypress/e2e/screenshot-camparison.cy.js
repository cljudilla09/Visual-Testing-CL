import ScreenshotComparison from "../pages/ScreenshotComparison"
import Assertions from "../Assertions/Assertions"
import { ss } from "../selectors/screenshot"

const sc = ScreenshotComparison
const { youngRocket, imgModal, subject89P13 } = ss


describe('Test Automation Exam', () => {

    //using a custom command search
    context("Using GCS", () => {

        it('Take a screenshot first', () => {
            cy.visit("https://cse.google.com/cse?cx=e3db8bc1a6c934dfa")
            cy.get("#gsc-i-id1").clear().type("Rocket Raccoon - Marvel{enter}")
            cy.get("div.gs-title > a:first()").invoke("removeAttr", "target")
                .then((elementLink) => {
                    cy.get(elementLink).click()
                })
            cy.wait(2000)
            cy.origin('https://marvelcinematicuniverse.fandom.com', {args: { youngRocket, imgModal } } , 
                ({youngRocket, imgModal}) => {
                    cy.get(youngRocket).scrollIntoView().click()
                    cy.wait(1000)
                    cy.get(imgModal).should('be.visible').screenshot('./youngRocket')
            });
        });
    });

    context("Tests for checking screenshots are matching or not", () => {

        beforeEach(() => {
            cy.visit("https://marvelcinematicuniverse.fandom.com/wiki/Rocket_Raccoon")
        })

        it('Compare The screen shot', () => {
            cy.scrollIntoElement(youngRocket)
            Assertions.checkElementIsVisible(youngRocket).click()
            sc.verifyScreenshotIsMatched()
        })

        //Failing this test purposely 
        it('Verify if Comaparing of the screenshots function is working', () => {
            cy.scrollIntoElement(subject89P13)
            Assertions.checkElementIsVisible(subject89P13).click()
            sc.verifyScreenshotIsMatched()
        });
    });

});


