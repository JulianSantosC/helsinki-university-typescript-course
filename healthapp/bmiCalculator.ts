import { isNotNumber, isNotPositive } from "./utils.ts";

interface BmiValues {
    height: number;
    weight: number;
}

const parseArguments = (args: string[]): BmiValues => {
    // Validate amout entries
    if (args.length < 4) throw new Error('Not enough arguments');
    if (args.length > 4) throw new Error('Too many arguments');

    // Validate numebrs
    if (isNotNumber(args[2])|| isNotNumber(args[3])) {
        throw new Error('Provided values were not numbers!');
    }

    // Validate positive values (for commands like 'npm run calculateBmi -- 180 -64')
    if (isNotPositive(args[2]) || isNotPositive(args[3])) {
        throw new Error('Provided values were not positives values!');
    }

    return {
        height: Number(args[2]),
        weight: Number(args[3])
    }
}

// It's assumed that "weight" corresponds to the person's mass (disregarding gravity), to use that received value derectly to calculate the BMI
const calculateBmi = (height: number, weight: number) : string => {
    // Convert the height in centimeters to meters
    const meters_height : number = height / 100;
    const calculatedBmi : number = weight / meters_height**2;

    // The texts below matches the text from Wikipedia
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

try {
    const {height, weight} = parseArguments(process.argv);

    // Call the main function
    console.log(calculateBmi(height, weight));
} catch (error: unknown) {
    let errorMessage = 'Something bad happened.';
    if (error instanceof Error) {
        errorMessage += ' Error: ' + error.message;
    }
    console.log(errorMessage);
}

