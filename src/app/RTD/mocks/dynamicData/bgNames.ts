export const getBgNames = () => {
  //console.log("GET BG NAMES");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:22:43",
    GUID: "DE7651EF-2052-4068-84FC-3B33B6047D65",
    data: [
      {
        bgId: "1",
        bgName: "GARMENT CARE",
      },
      {
        bgId: "2",
        bgName: "MALE GROOMING",
      },
      {
        bgId: "3",
        bgName: "MOTHER & CHILD CARE",
      },
      {
        bgId: "4",
        bgName: "ORAL HEALTH CARE",
      },
    ],
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
