export const  getOcooLayer2YTD = () => {
    // console.log("GET OCOO L2");

    const response = {
        statusMessage: "Successful",
        statusCode: "200",
        timeStamp: "2020-07-03T15:22:43",
        GUID: "DE7651EF-2052-4068-84FC-3B33B6047D65",
        data: [
            {
                year: 2021,
                month: 5,
                cumulativeBudget: 180.0,
                cumulative: 154.6,
                valueStatus: 0,
                title: "M1"
            },
            {
                year: 2021,
                month: 4,
                cumulativeBudget: 120.0,
                cumulative: 109.6,
                valueStatus: 1,
                title: "M2"
            },
            {
                year: 2021,
                month: 3,
                cumulativeBudget: 100.0,
                cumulative: 94.3,
                valueStatus: 0,
                title: "M3"
            },
            {
                year: 2021,
                month: 2,
                cumulativeBudget: 80.0,
                cumulative: 68.1,
                valueStatus: 0,
                title: "M4"
            },
            {
                year: 2021,
                month: 1,
                cumulativeBudget: 40.0,
                cumulative: 30.0,
                valueStatus: 0,
                title: "M5"
            }

        ]

    };


    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({data: response.data});
        }, 100);
    });
};
