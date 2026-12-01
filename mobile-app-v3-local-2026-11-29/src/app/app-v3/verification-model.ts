export function verificationChecks(data: Record<string,string>) {
  return [Boolean(data.academic), Boolean(data.passport), data.english === "No" || Boolean(data.englishReport), data.leadConfirmed === "yes", Boolean(data.intake && data.budget)];
}
