export interface ClinicalParameter {
    name: string;
    value: number;
    min: number;
    max: number;
    unit: string;
}

export const sampleParameters: ClinicalParameter[] = [
    { name: "Hemoglobin", value: 14.5, min: 13.0, max: 17.5, unit: "g/dL" },
    { name: "WBC Count", value: 6.8, min: 4.5, max: 11.0, unit: "x10^9/L" },
    { name: "Platelets", value: 250, min: 150, max: 450, unit: "x10^9/L" },
    { name: "Fasting Glucose", value: 115, min: 70, max: 99, unit: "mg/dL" },
    { name: "Total Cholesterol", value: 195, min: 125, max: 200, unit: "mg/dL" },
    { name: "Triglycerides", value: 135, min: 50, max: 150, unit: "mg/dL" },
    { name: "Calcium", value: 9.4, min: 8.5, max: 10.5, unit: "mg/dL" },
    { name: "Vitamin D", value: 31, min: 30, max: 100, unit: "ng/mL" },
];
