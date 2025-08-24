
export interface Strength {
  id: string;
  title: string;
  description: string;
}

export interface ProposalData {
  clientName: string;
  clientCompany: string;
  date: string;
  userStrengths: Strength[];
  monthlyRate: number;
}
