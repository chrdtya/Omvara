import { principles, processSteps, team, whyPoints } from "@/data/company";
import { mock } from "./_client";

export const getPrinciples = async () => mock(principles);
export const getProcessSteps = async () => mock(processSteps);
export const getWhyPoints = async () => mock(whyPoints);
export const getTeam = async () => mock(team);
