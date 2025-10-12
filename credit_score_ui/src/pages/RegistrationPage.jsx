import React, { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CircleQuestionMark,
  ChartCandlestick,
  HandCoins,
  CircleDollarSign,
  BriefcaseBusiness,
  CalendarDays,
  Flag,
  CalendarX2,
  Library,
  MessageCircleQuestionMark,
  CircleUserRound,
  Blocks,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../utils/schemas";
import GaugeComponent from "react-gauge-component";
import ErrorMessage from "@/components/ErrorMessage";
import { restrictUserInput, getRequestBody } from "../utils/helpers";
import axios from "axios";
import SpinnerWithOverlay from "@/components/SpinnerWithOverlay";

const RegistrationPage = () => {
  const [score, setScore] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "all",
    defaultValues: {
      loanAmount: null,
      previousDues: null,
      pledgedValue: null,
      loanReason: "",
      job: "",
      yearOfExperience: null,
      derogatoryReports: null,
      delinquencies: null,
      oldestCredit: null,
      recentEnquiries: null,
      openAccounts: null,
      debtToIncome: null,
    },
  });

  // useEffect(() => {
  //   if (errors){
  //     console.log(errors);
  //     console.log(isValid);
  //   }
  // }, [errors]);

  const dynamicColor = useMemo(() => {
    if (score <= 50) {
      // Red → Yellow
      const ratio = score / 50;
      const r = 255;
      const g = Math.round(255 * ratio);
      const b = 0;
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      // Yellow → Green
      const ratio = (score - 50) / 50;
      const r = Math.round(255 * (1 - ratio));
      const g = 255;
      const b = 0;
      return `rgb(${r}, ${g}, ${b})`;
    }
  }, [score]);

  const scoreCategory = useMemo(() => {
    console.log(score);
    if (score <= 40) {
      return "Poor";
    } else if (score <= 60) {
      return "Average";
    } else if (score <= 80) {
      return "Good";
    } else {
      return "Excellent";
    }
  }, [score]);

  //   handle submission
  const onSubmit = async (data) => {
    console.log(data);
    const requestBody = getRequestBody(data);
    try {
      const response = await axios.post(
        "http://localhost:8000/predict",
        requestBody,
        {
          headers: {
            "Content-Type": "application/json",
          },
          allowCredentials: true,
        }
      );
      console.log(response.data);
      setScore(response.data.probability);
    } catch (error) {
      console.error(error);
      setScore(0);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex-col items-center justify-center p-4">
      {isSubmitting && <SpinnerWithOverlay />}
      <div className="w-full">
        <div className="text-center mb-4">
          <span className="text-3xl font-bold text-white tracking-wider">
            Credit Scoring Model
          </span>
        </div>

        <Card className="bg-gray-800 border-gray-700 shadow-xl w-full max-w-[550px] mx-auto rounded-2xl">
          <CardHeader className="text-center pb-0 mb-0">
            <CardTitle className="text-2xl font-bold text-white mb-0 pb-0">
              Enter Details
            </CardTitle>
          </CardHeader>
          {score && <div>
            <h3 className="text-xl font-bold text-white">
              This person's credit score is{" "}
              <span style={{ color: `${dynamicColor}` }}>
                {scoreCategory}
              </span>
            </h3>
            <div className="flex items-center justify-center w-full">
              <GaugeComponent
                id="credit-score-gauge"
                className="w-full max-w-[400px] h-auto"
                value={score}
                minValue={0}
                maxValue={100}
                type="semicircle"
                arc={{
                  gradient: true,
                  colorArray: ["#FF0000", "#FFFF00", "#00FF00"], // red → yellow → green
                  width: 0.3,
                  padding: 0,
                }}
                pointer={{
                  color: `${dynamicColor}`,
                  length: 0.75,
                  width: 6,
                }}
                labels={{
                  valueLabel: {
                    defaultLabelConfig: {
                      formatTextValue: (v) => `${v}%`,
                    },
                  },
                  tickLabels: {
                    type: "outer",
                    ticks: [
                      { value: 0 },
                      { value: 20 },
                      { value: 40 },
                      { value: 60 },
                      { value: 80 },
                      { value: 100 },
                    ],
                    defaultTickValueConfig: {
                      formatTextValue: (v) => `${v}%`,
                      style: { fill: "#00e2adff", fontSize: "14px" },
                    },
                  },
                }}
              />
            </div>
          </div>}
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="loanAmount"
                    className="text-white font-medium"
                  >
                    Loan Amount
                  </Label>
                  <div className="relative">
                    <CircleDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="loanAmount"
                      type="number"
                      placeholder="Enter the loan amount"
                      {...register("loanAmount")}
                      onChange={(e) => {
                        restrictUserInput(e);
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.loanAmount} />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="previousDues"
                    className="text-white font-medium"
                  >
                    Previous Dues
                  </Label>
                  <div className="relative">
                    <HandCoins className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="previousDues"
                      type="number"
                      placeholder="Enter previous due amount"
                      {...register("previousDues")}
                      onChange={(e) => {
                        restrictUserInput(e);
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.previousDues} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="pledgedValue"
                    className="text-white font-medium"
                  >
                    Pledged Property Value
                  </Label>
                  <div className="relative">
                    <ChartCandlestick className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="pledgedValue"
                      type="number"
                      placeholder="Enter pledged property value"
                      {...register("pledgedValue")}
                      onChange={(e) => {
                        restrictUserInput(e);
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.pledgedValue} />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="loanReason"
                    className="text-white font-medium"
                  >
                    Reason for Loan
                  </Label>
                  <div className="relative">
                    <CircleQuestionMark className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                      defaultValue=""
                      id="loanReason"
                      {...register("loanReason")}
                      className="pl-10 pr-3 bg-gray-700 border border-gray-600 text-gray-500 text-sm placeholder-gray-400 focus:ring-teal-400 rounded-md w-full h-9"
                    >
                      <option value="" disabled hidden>
                        Select a reason
                      </option>
                      <option value="1">Home Improvement</option>
                      <option value="2">Debt Consolidation</option>
                    </select>
                  </div>
                  <ErrorMessage error={errors.loanReason} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="job" className="text-white font-medium">
                    Job
                  </Label>
                  <div className="relative">
                    <BriefcaseBusiness className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                      defaultValue=""
                      id="job"
                      {...register("job")}
                      className="
                    pl-8 pr-3 bg-gray-700 border 
                    border-gray-600 text-gray-500 
                    text-sm placeholder-gray-400 
                    focus:ring-teal-400 rounded-md 
                    w-full h-9"
                    >
                      <option value="" disabled hidden>
                        Select the job
                      </option>
                      <option value="1">Office</option>
                      <option value="2">Sales</option>
                      <option value="3">Professional Executive</option>
                      <option value="4">Self Employed</option>
                      <option value="5">Other</option>
                    </select>
                  </div>
                  <ErrorMessage error={errors.job} />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="yearOfExperience"
                    className="text-white font-medium"
                  >
                    Years of Experience
                  </Label>
                  <div className="relative">
                    <CalendarDays className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="yearOfExperience"
                      type="number"
                      placeholder="Enter years of experience"
                      {...register("yearOfExperience")}
                      onChange={(e) => {
                        restrictUserInput(e, "float");
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.yearOfExperience} />
                </div>

                {/* Last Name Field */}
                <div className="space-y-2">
                  <Label
                    htmlFor="derogatoryReports"
                    className="text-white font-medium"
                  >
                    Derogatory Reports
                  </Label>
                  <div className="relative">
                    <Flag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="derogatoryReports"
                      type="number"
                      placeholder="Enter derogatory reports"
                      {...register("derogatoryReports")}
                      onChange={(e) => {
                        restrictUserInput(e);
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.derogatoryReports} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* First Name Field */}
                <div className="space-y-2">
                  <Label
                    htmlFor="delinquencies"
                    className="text-white font-medium"
                  >
                    Delinquencies
                  </Label>
                  <div className="relative">
                    <CalendarX2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="delinquencies"
                      type="number"
                      placeholder="Enter delinquencies"
                      {...register("delinquencies")}
                      onChange={(e) => {
                        restrictUserInput(e);
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.delinquencies} />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="oldestCredit"
                    className="text-white font-medium"
                  >
                    Oldest Credit Age
                  </Label>
                  <div className="relative">
                    <Library className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="oldestCredit"
                      type="number"
                      placeholder="Enter oldest credit"
                      {...register("oldestCredit")}
                      onChange={(e) => {
                        restrictUserInput(e);
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.oldestCredit} />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="recentEnquiries"
                    className="text-white font-medium"
                  >
                    Recent Enquires
                  </Label>
                  <div className="relative">
                    <MessageCircleQuestionMark className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="recentEnquiries"
                      type="number"
                      placeholder="Recent Enquires"
                      {...register("recentEnquiries")}
                      onChange={(e) => {
                        restrictUserInput(e);
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.recentEnquiries} />
                </div>
                {/* Last Name Field */}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="openAccounts"
                    className="text-white font-medium"
                  >
                    Open Accounts
                  </Label>
                  <div className="relative">
                    <CircleUserRound className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="openAccounts"
                      type="number"
                      placeholder="Enter open accounts"
                      {...register("openAccounts")}
                      onChange={(e) => {
                        restrictUserInput(e);
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.openAccounts} />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="debtToIncome"
                    className="text-white font-medium"
                  >
                    Debt to Income Ratio
                  </Label>
                  <div className="relative">
                    <Blocks className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="debtToIncome"
                      type="number"
                      placeholder="Enter debt to income ratio"
                      {...register("debtToIncome")}
                      onChange={(e) => {
                        restrictUserInput(e, "float", 2);
                      }}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    />
                  </div>
                  <ErrorMessage error={errors.debtToIncome} />
                </div>
              </div>
              {/* Register Button */}
              <Button
                type="button"
                disabled={
                  isSubmitting || (Object.keys(errors).length > 0 && !isValid)
                }
                onClick={handleSubmit(onSubmit)}
                className="w-full bg-teal-500 hover:!bg-teal-600 text-white font-medium py-6 text-base focus:outline-none focus:ring-0"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-shield-check-icon lucide-shield-check"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                {isSubmitting ? "Checking..." : "Check"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegistrationPage;
