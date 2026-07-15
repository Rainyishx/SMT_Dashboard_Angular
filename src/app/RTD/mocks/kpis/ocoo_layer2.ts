const getOcooLayer2CurrentMonth = () => {
    // console.log("GET OCOO L2");

    const response = {
        statusMessage: "Successful",
        statusCode: "200",
        timeStamp: "2020-07-03T15:22:43",
        GUID: "DE7651EF-2052-4068-84FC-3B33B6047D65",
        data: [
            {
                year: 2021,
                week: 39,
                period: "1-30 Sep",
                monthBudget: 180.0,
                cumulative: 154.6,
                valueStatus: 1,
                title: "W39"
            },
            {
                year: 2021,
                week: 38,
                period: "1-26 Sep",
                monthBudget: 180.0,
                cumulative: 109.6,
                valueStatus: 0,
                title: "W38"
            },
            {
                year: 2021,
                week: 37,
                period: "1-19 Sep",
                monthBudget: 180.0,
                cumulative: 94.3,
                valueStatus: 0,
                title: "W37"
            },
            {
                year: 2021,
                week: 36,
                period: "1-12 Sep",
                monthBudget: 180.0,
                cumulative: 68.1,
                valueStatus: 0,
                title: "W36"
            },
            {
                year: 2021,
                week: 35,
                period: "1-5 Sep",
                monthBudget: 180.0,
                cumulative: 30,
                valueStatus: 0,
                title: "W35"
            }


        ]

    };


    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({data: response.data});
        }, 100);
    });
};


