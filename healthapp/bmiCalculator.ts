// It's assumed that "weight" corresponds to the person's mass (disregarding gravity), to use that received value derectly to calculate the BMI
const calculateBmi = (height: number, weight: number) : string => {
    // Convert the height in centimeters to meters
    const meters_height : number = height / 100;
    const calculatedBmi : number = weight / meters_height**2;

    if (calculatedBmi < 16) {
        return 'Underweight (Severe thinness)';
    } else if (calculatedBmi >= 16 && calculatedBmi < 17) {
        return 'Underweight (Moderate thinness)';
    } else if (calculatedBmi >= 17 && calculatedBmi < 18.5) {
        return 'Underweight (Mild thinness)';
    } else if (calculatedBmi >= 18.5 && calculatedBmi < 25) {
        return 'Normal range';
    } else if (calculatedBmi >= 25 && calculatedBmi < 30) {
        return 'Overweight (Pre-obese)';
    } else if (calculatedBmi >= 30 && calculatedBmi < 35) {
        return 'Obese (Class I)';
    } else if (calculatedBmi >= 35 && calculatedBmi < 40) {
        return 'Obese (Class II)';
    } else { // calculatedBmi > 40
        return 'Obese (Class III)';
    } 
}

console.log(calculateBmi(180, 74))

