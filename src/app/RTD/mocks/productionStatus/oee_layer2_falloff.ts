export const getOEELayer2Falloff = () => {
  // console.log("GET OEE FALLOFF LAYER 2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:45:49",
    GUID: "66785D37-A05C-4288-9067-C1750BFB6CDD",
    data: [
      { falloffName: "Test Reject 1", value: "15" },
      {
        falloffName: "Test Reject 2",
        value: "25",
      },
      {
        falloffName: "Test Reject 3",
        value: "85",
      },
      {
        falloffName: "Test Reject 4",
        value: "55",
      },
      {
        falloffName: "Test Reject 5",
        value: "55",
      },
      {
        falloffName: "Test Reject 6",
        value: "55",
      },
      {
        falloffName: "Test Reject 7",
        value: "55",
      },
    ],
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
