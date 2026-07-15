export const getOcooLayer2PastDate = () => {
    // console.log("GET OCOO L2");

    const response = {
        statusMessage: "Successful",
        statusCode: "200",
        timeStamp: "2020-07-03T15:22:43",
        GUID: "DE7651EF-2052-4068-84FC-3B33B6047D65",
        data: [
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 9,
                budget: 145.8,
                actual: 145.8,
                valueStatus: 0,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 8,
                budget: 130.7,
                actual: 145.8,
                valueStatus: 1,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 7,
                budget: 125.7,
                actual: 145.8,
                valueStatus: 1,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 6,
                budget: 145.8,
                actual: 145.8,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 5,
                budget: 135.6,
                actual: 145.8,
                valueStatus: 0,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 4,
                budget: 144.2,
                actual: 145.8,
                valueStatus: 0,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 3,
                budget: 134.7,
                actual: 145.8,
                valueStatus: 1,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 2,
                budget: 160.3,
                actual: 145.8,
                valueStatus: 1,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 1,
                budget: 100.7,
                actual: 145.8,
                valueStatus: 0,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 12,
                budget: 145.8,
                actual: 145.8,
                valueStatus: 0,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 11,
                budget: 195.6,
                actual: 145.8,
                valueStatus: 0,
                title: "M10"
            },
            {
                year: 2021,
                timeUnitName: "MONTH",
                timeUnitValue: 10,
                budget: 170.4,
                actual: 145.8,
                valueStatus: 0,
                title: "M10"
            }


        ]

    };


    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({data: response.data});
        }, 100);
    });
};
