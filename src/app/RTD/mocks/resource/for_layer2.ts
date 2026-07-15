export const getFORLayer2 = () => {
  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:18:02",
    GUID: "951BDEBC-73C9-40DB-A9E9-2ACD59621054",
    data: [
      {
        rejectName: "Reject name name name 1",
        value: "6570"
      },
      {
        rejectName: "Reject name 2",
        value: "4586"
      },
      {
        rejectName: "Reject name 3",
        value: "3243"
      },
      {
        rejectName: "Reject name 4",
        value: "2663"
      },
      {
        rejectName: "Reject name 5",
        value: "1108"
      },
      {
        rejectName: "Reject name 6",
        value: "644"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
