import { isNotNumber, isNotPositive } from "./utils.ts";

interface ExerciseData {
    periodLength: number;
    trainingDays: number;
    success: boolean;
    rating: number;
    ratingDescription: string;
    target: number;
    average: number;
}

interface rating {
    ratingValue: number;
    ratingDescription: string;
}

interface exerciseCalcultorValues {
    hoursList: number[],
    target: number
}

const parseArguments = (args: string[]): exerciseCalcultorValues => {
    /* parseArguments function info: 
        - args[2] has the target value
        - args[3] to args[args.length - 1] has the array with hours by day
    */
    // Validate amout entries
    if (args.length < 4) throw new Error('Not enough arguments');

    // Validate target
    if (isNotNumber(args[2])) {
        throw new Error('The first provided value was not number!');
    }

    // Validate positive values
    if (isNotPositive(args[2])) {
        throw new Error('The first provided value were not positive!');
    }

    // Array's validation
    const hoursList: number[] = [];

    for (let i = 3; i < args.length; i++) { // Array values start from args[3] position
        if (isNotNumber(args[i])) throw new Error('Provided values for hours by day were not numbers!');
        if (isNotPositive(args[i])) throw new Error('Provided values for hours by day were not positives!');

        hoursList.push(Number(args[i]));
    }
    
    

    return {
        hoursList: hoursList,
        target: Number(args[2])
    }
}


/*
There are three rating levels:
    1. Less than 60%
    2. From 60% to 100% (exclusive)
    3. 100% or more

Note: the average is already a percentage value
*/
const getRatingDescription = (average: number, target: number): rating => {
    const averageInPercentage = (average / target) * 100
    if (averageInPercentage < 60) {
        return  {
            ratingValue: 1,
            ratingDescription: 'It is a good start. Keep trying to build your muscles :D'
        }
    } else if (averageInPercentage >= 60 && averageInPercentage < 100) {
        return {
            ratingValue: 2,
            ratingDescription: 'Keep going! you were to a few steps away from reaching your goal, the next time you will do it!'
        }
    } else { // averageInPercentage >= 100
        return {
            ratingValue: 3,
            ratingDescription: 'Excellent, you did it! Congratulations, keep it up'
        }
    }
}

const calculateExercise = (hoursByDay: number[], target: number): ExerciseData => {
    const periodLength = hoursByDay.length;
    let trainingDays = 0;
    let totalHours = 0;
    hoursByDay.forEach(hours => {
        // Calculate training Days
        if (hours > 0) trainingDays += 1;

        // Calculate total training hours time
        totalHours += hours
    });

    // Calculate average
    const average = totalHours / periodLength;

    return {
        periodLength: periodLength,
        trainingDays: trainingDays,
        success: average >= target,
        rating: getRatingDescription(average, target).ratingValue,
        ratingDescription: getRatingDescription(average, target).ratingDescription,
        target: target,
        average: average
    }
}

try {
    const {hoursList, target} = parseArguments(process.argv);
    console.log(calculateExercise(hoursList, target));
} catch (error: unknown) {
    let errorMessage = 'Something bad happened.';
    if (error instanceof Error) {
        errorMessage += ' Error: ' + error.message;
    }
    console.log(errorMessage);
}