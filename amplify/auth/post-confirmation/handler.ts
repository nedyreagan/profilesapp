export const handler = async (event: any) => {
  console.log("User signed up:", event);
  return event;
};