export const getTrackingLayer1 = () => {
  // console.log("GET TRACKING LAYER 1");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:30:43",
    GUID: "A73456CE-984B-4CC5-ADDE-3B6534A7FA9F",
    data: [
      {
        productSegment: "One Blade",
        plan: "94499",
        actual: "92428",
        planvsactual: (Math.floor(Math.random() * 100) + 1).toString(),
        planActualValueStatus: "0",
        progress: "94",
        progressValueStatus: "1",
        onTime: "93",
        onTimeValueStatus: "1",
        change: "96",
        changeValueStatus: "1"
      },
      {
        productSegment: "Multigroom",
        plan: "91982",
        actual: "87894",
        planvsactual: "96",
        planActualValueStatus: "1",
        progress: "95",
        progressValueStatus: "0",
        onTime: "93",
        onTimeValueStatus: "0",
        change: "98",
        changeValueStatus: "0"
      },
      {
        productSegment: "Trimmer",
        plan: "84341",
        actual: "80992",
        planvsactual: "96",
        planActualValueStatus: "1",
        progress: "99",
        progressValueStatus: "1",
        onTime: "100",
        onTimeValueStatus: "0",
        change: "94",
        changeValueStatus: "1"
      },
      {
        productSegment: "Clipper",
        plan: "83982",
        actual: "75441",
        planvsactual: "90",
        planActualValueStatus: "1",
        progress: "90",
        progressValueStatus: "1",
        onTime: "94",
        onTimeValueStatus: "1",
        change: "94",
        changeValueStatus: "0"
      },
      {
        productSegment: "Shaver",
        plan: "94061",
        actual: "90438",
        planvsactual: "96",
        planActualValueStatus: "1",
        progress: "97",
        progressValueStatus: "1",
        onTime: "98",
        onTimeValueStatus: "1",
        change: "93",
        changeValueStatus: "0"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};

