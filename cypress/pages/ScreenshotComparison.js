import { ss } from "../selectors/screenshot"

const { imgModal } = ss

class ScreenshotComparison {

    verifyScreenshotIsMatched(){
        return cy.get(imgModal).matchImageSnapshot("youngRocket", 
            { failureThreshold: 0.1, failureThresholdType: 'percent' }
        ) 
    }
}


export default new ScreenshotComparison