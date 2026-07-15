export const getDigitalTwin= () => {
  // Comment/uncomment to test different BGs
  const response =
      {
          "statusCode":"200",
          "statusMessage":"Successful",
          "timestamp":"2020-05-13T13:10:10",
          "guid":"e02a9697-ea82-490e-8dd5-ecdaa0bfd2bd",
          "data":[
            {
              mcName:"Die 1231231231231231231 cast 8",
              mcStatus:4,
              mcCoordX:56,
              mcCoordY:60,
              mcSize:1
            },
            {
              mcName:"Mechline Astro",
              mcStatus:1,
              mcCoordX:35.9,
              mcCoordY:58.6,
              mcSize:1
            },
            {
              mcName:"Soleplate Assy 1",
              mcStatus:1,
              mcCoordX:45.3,
              mcCoordY:43,
              mcSize:2
            },
            {
              mcName:"Soleplate Assy 2",
              mcStatus:1,
              mcCoordX:34.5,
              mcCoordY:46,
              mcSize:2
            },
            {
              mcName:"Soleplate  1123123123123123231231231 231 Assy 3",
              mcStatus:3,
              mcCoordX:40.2,
              mcCoordY:29,
              mcSize:2
            },
            {
              mcName:"Soleplate Assy 4",
              mcStatus:1,
              mcCoordX:29,
              mcCoordY:65,
              mcSize:2
            },
            {
              mcName:"Solgel ",
              mcStatus:2,
              mcCoordX:20.8,
              mcCoordY:65.1,
              mcSize:2
            }
          ]
          // "data":[
          //     {
          //         "bgName":"GARMENT CARE",
          //         "bgData":[
          //             {
          //                 "zoneName":"Soleplate Assy",
          //                 "zoneCoordX":27.3958333333333,
          //                 "zoneCoordY":35.5555555555556,
          //                 "zoneData":[
          //                     {
          //                         mcName:"Die 1231231231231231231 cast 8",
          //                        mcStatus:4,
          //                        mcCoordX:52.4,
          //                         mcCoordY:17.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Mechline Astro",
          //                        mcStatus:1,
          //                        mcCoordX:35.9,
          //                         mcCoordY:58.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Soleplate Assy 1",
          //                        mcStatus:1,
          //                        mcCoordX:23.3,
          //                         mcCoordY:22.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Soleplate Assy 2",
          //                        mcStatus:1,
          //                        mcCoordX:23.5,
          //                         mcCoordY:25.7,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Soleplate  1123123123123123231231231 231 Assy 3",
          //                        mcStatus:3,
          //                        mcCoordX:24.2,
          //                         mcCoordY:29,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Soleplate Assy 4",
          //                        mcStatus:1,
          //                        mcCoordX:31.3,
          //                         mcCoordY:31.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Solgel ",
          //                        mcStatus:1,
          //                        mcCoordX:11.8,
          //                         mcCoordY:27.1,
          //                         mcSize:2
          //                     }
          //                 ]
          //             },
          //             {
          //                 "zoneName":"Main Assy",
          //                 "zoneCoordX":27.96875,
          //                 "zoneCoordY":62.6851851851852,
          //                 "zoneData":[
          //                     {
          //                         mcName:"Mechline Astro ",
          //                        mcStatus:"1",
          //                        mcCoordX:35.89,
          //                         mcCoordY:58.6,
          //                         mcSize:1
          //                     }
          //                 ]
          //             },
          //             {
          //                 "zoneName":"Die Cast",
          //                 "zoneCoordX":54.8,
          //                 "zoneCoordY":32.5,
          //                 "zoneData":[
          //                     {
          //                         mcName:"Die cast 8",
          //                        mcStatus:4,
          //                        mcCoordX:52.4,
          //                         mcCoordY:17.5,
          //                         mcSize:1
          //                     }
          //                 ]
          //             }
          //         ]
          //     },
          //     {
          //         "bgName":"MOTHER CHILD CARE",
          //         "bgData":[
          //             {
          //                 "zoneName":"Main Assy",
          //                 "zoneCoordX":27.96875,
          //                 "zoneCoordY":62.6851851851852,
          //                 "zoneData":[
          //                     {
          //                         mcName:"Arburg 2K 570A #1",
          //                        mcStatus:1,
          //                        mcCoordX:76.6,
          //                         mcCoordY:60.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#1",
          //                        mcStatus:"1",
          //                        mcCoordX:58.2,
          //                         mcCoordY:46.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#2",
          //                        mcStatus:1,
          //                        mcCoordX:58.2,
          //                         mcCoordY:47.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#3",
          //                        mcStatus:1,
          //                        mcCoordX:58.2,
          //                         mcCoordY:48.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#4",
          //                        mcStatus:1,
          //                        mcCoordX:58.1,
          //                         mcCoordY:49.8,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#5",
          //                        mcStatus:1,
          //                        mcCoordX:58.1,
          //                         mcCoordY:50.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#6",
          //                        mcStatus:1,
          //                        mcCoordX:58,
          //                         mcCoordY:51.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#7",
          //                        mcStatus:1,
          //                        mcCoordX:58,
          //                         mcCoordY:52.8,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#8",
          //                        mcStatus:1,
          //                        mcCoordX:58,
          //                         mcCoordY:53.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#9",
          //                        mcStatus:1,
          //                        mcCoordX:58,
          //                         mcCoordY:54.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Engel 120T #1",
          //                        mcStatus:1,
          //                        mcCoordX:79.4,
          //                         mcCoordY:57.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Engel 120T #2",
          //                        mcStatus:1,
          //                        mcCoordX:79.3,
          //                         mcCoordY:58.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Engel 120T #3",
          //                        mcStatus:1,
          //                        mcCoordX:79.2,
          //                         mcCoordY:59.4,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Final Assy #1",
          //                        mcStatus:1,
          //                        mcCoordX:52.7,
          //                         mcCoordY:44.8,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #10",
          //                        mcStatus:1,
          //                        mcCoordX:63.1,
          //                         mcCoordY:60.3,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #11",
          //                        mcStatus:1,
          //                        mcCoordX:82.4,
          //                         mcCoordY:45.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #12",
          //                        mcStatus:1,
          //                        mcCoordX:81.5,
          //                         mcCoordY:55.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #13",
          //                        mcStatus:1,
          //                        mcCoordX:79.5,
          //                         mcCoordY:54.9,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #14",
          //                        mcStatus:1,
          //                        mcCoordX:74,
          //                         mcCoordY:52.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #2",
          //                        mcStatus:1,
          //                        mcCoordX:52.6,
          //                         mcCoordY:54.3,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #3",
          //                        mcStatus:1,
          //                        mcCoordX:52.6,
          //                         mcCoordY:57.7,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #4",
          //                        mcStatus:1,
          //                        mcCoordX:67.8,
          //                         mcCoordY:45.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #5",
          //                        mcStatus:1,
          //                        mcCoordX:67.1,
          //                         mcCoordY:54.3,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #6",
          //                        mcStatus:1,
          //                        mcCoordX:66.9,
          //                         mcCoordY:59.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #7",
          //                        mcStatus:1,
          //                        mcCoordX:74.5,
          //                         mcCoordY:45.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #8",
          //                        mcStatus:1,
          //                        mcCoordX:73.7,
          //                         mcCoordY:54.7,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #9",
          //                        mcStatus:1,
          //                        mcCoordX:73.2,
          //                         mcCoordY:60.3,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #1",
          //                        mcStatus:1,
          //                        mcCoordX:88.4,
          //                         mcCoordY:90,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #2",
          //                        mcStatus:1,
          //                        mcCoordX:88.7,
          //                         mcCoordY:89.2,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #3",
          //                        mcStatus:1,
          //                        mcCoordX:88.9,
          //                         mcCoordY:88.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #4",
          //                        mcStatus:1,
          //                        mcCoordX:89.1,
          //                         mcCoordY:87.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #5",
          //                        mcStatus:1,
          //                        mcCoordX:89.2,
          //                         mcCoordY:86.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #6",
          //                        mcStatus:1,
          //                        mcCoordX:89.3,
          //                         mcCoordY:85.2,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #7",
          //                        mcStatus:1,
          //                        mcCoordX:89.5,
          //                         mcCoordY:84.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #8",
          //                        mcStatus:1,
          //                        mcCoordX:89.6,
          //                         mcCoordY:83.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #10",
          //                        mcStatus:1,
          //                        mcCoordX:87.6,
          //                         mcCoordY:90.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #11",
          //                        mcStatus:1,
          //                        mcCoordX:87.8,
          //                         mcCoordY:89,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #12",
          //                        mcStatus:1,
          //                        mcCoordX:87.9,
          //                         mcCoordY:87.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #13",
          //                        mcStatus:1,
          //                        mcCoordX:88,
          //                         mcCoordY:86.8,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #14",
          //                        mcStatus:1,
          //                        mcCoordX:88.4,
          //                         mcCoordY:85.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #15",
          //                        mcStatus:1,
          //                        mcCoordX:88.5,
          //                         mcCoordY:84.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #16",
          //                        mcStatus:1,
          //                        mcCoordX:88.7,
          //                         mcCoordY:83.4,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #17",
          //                        mcStatus:1,
          //                        mcCoordX:88.9,
          //                         mcCoordY:82.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #18",
          //                        mcStatus:1,
          //                        mcCoordX:89.1,
          //                         mcCoordY:81.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #19",
          //                        mcStatus:1,
          //                        mcCoordX:77.2,
          //                         mcCoordY:52.2,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #20",
          //                        mcStatus:1,
          //                        mcCoordX:77.2,
          //                         mcCoordY:53.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #21",
          //                        mcStatus:1,
          //                        mcCoordX:80.9,
          //                         mcCoordY:46.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #9",
          //                        mcStatus:1,
          //                        mcCoordX:87.4,
          //                         mcCoordY:91.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #1",
          //                        mcStatus:1,
          //                        mcCoordX:70.9,
          //                         mcCoordY:46.8,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #2",
          //                        mcStatus:1,
          //                        mcCoordX:70.8,
          //                         mcCoordY:48.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #3",
          //                        mcStatus:1,
          //                        mcCoordX:70.7,
          //                         mcCoordY:50.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #4",
          //                        mcStatus:4,
          //                        mcCoordX:70.6,
          //                         mcCoordY:52.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #5",
          //                        mcStatus:1,
          //                        mcCoordX:70.5,
          //                         mcCoordY:53.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #6",
          //                        mcStatus:1,
          //                        mcCoordX:70.3,
          //                         mcCoordY:55.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #7",
          //                        mcStatus:1,
          //                        mcCoordX:70.2,
          //                         mcCoordY:57.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 530T #10",
          //                        mcStatus:1,
          //                        mcCoordX:77.8,
          //                         mcCoordY:47,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 530T #11",
          //                        mcStatus:1,
          //                        mcCoordX:77.7,
          //                         mcCoordY:48.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 530T #12",
          //                        mcStatus:1,
          //                        mcCoordX:77.4,
          //                         mcCoordY:50.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k LSR 360T #13",
          //                        mcStatus:1,
          //                        mcCoordX:76.8,
          //                         mcCoordY:58,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k LSR 360T #8",
          //                        mcStatus:1,
          //                        mcCoordX:70.1,
          //                         mcCoordY:59,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k LSR 360T #9",
          //                        mcStatus:1,
          //                        mcCoordX:70,
          //                         mcCoordY:60.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #01",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:46,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #02",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:47.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #03",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:49.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #04",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:50.4,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #05",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:51.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #06",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:53.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #07",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:54.4,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #08",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:55.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #09",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:56.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #10",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:58.2,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #11",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:59.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #12",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:60.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #13",
          //                        mcStatus:1,
          //                        mcCoordX:76.9,
          //                         mcCoordY:56.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #1",
          //                        mcStatus:1,
          //                        mcCoordX:50.3,
          //                         mcCoordY:46,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #10",
          //                        mcStatus:1,
          //                        mcCoordX:63.5,
          //                         mcCoordY:57.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #11",
          //                        mcStatus:1,
          //                        mcCoordX:84.3,
          //                         mcCoordY:46.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #12",
          //                        mcStatus:1,
          //                        mcCoordX:83.4,
          //                         mcCoordY:54.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #2",
          //                        mcStatus:1,
          //                        mcCoordX:50.3,
          //                         mcCoordY:52.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #3",
          //                        mcStatus:1,
          //                        mcCoordX:50.3,
          //                         mcCoordY:59.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #4",
          //                        mcStatus:1,
          //                        mcCoordX:65.6,
          //                         mcCoordY:46.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #5",
          //                        mcStatus:1,
          //                        mcCoordX:65.2,
          //                         mcCoordY:53.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #6",
          //                        mcStatus:1,
          //                        mcCoordX:64.9,
          //                         mcCoordY:58.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #7",
          //                        mcStatus:1,
          //                        mcCoordX:72.5,
          //                         mcCoordY:46.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #8",
          //                        mcStatus:1,
          //                        mcCoordX:71.9,
          //                         mcCoordY:53.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #9",
          //                        mcStatus:1,
          //                        mcCoordX:71.4,
          //                         mcCoordY:59.6,
          //                         mcSize:1
          //                     }
          //                 ]
          //             }
          //         ]
          //     },
          //     {
          //         "bgName":"MALE GROOMING",
          //         "bgData":[
          //             {
          //                 "zoneName":"Main Assy",
          //                 "zoneCoordX":58.8541666666667,
          //                 "zoneCoordY":85.1851851851852,
          //                 "zoneData":[
          //                     {
          //                         mcName: "A-Team #1",
          //                        mcStatus: 1,
          //                         mcCoordX: 48.9,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "A-Team #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 47.6,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "A-Team/Flexi",
          //                        mcStatus: 1,
          //                        mcCoordX: 63.4,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Baracus #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 45.4,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Baracus #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 46.6,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Baracus #3",
          //                        mcStatus: 1,
          //                        mcCoordX: 47.9,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Baracus #4",
          //                        mcStatus: 1,
          //                        mcCoordX: 49.0,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "BT 1000 #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 72.6,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "BT 1000 #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 75.5,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "BT 3000 #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 54.8,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "BT 3000 #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 53.5,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Chimera Line #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 46.1,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Chimera Line #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 45.1,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Neo 3000 MLU #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 63.6,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Neo 3000 MLU #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 64.9,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Neo 5000",
          //                        mcStatus: 1,
          //                        mcCoordX: 64.7,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Salt Line #04",
          //                        mcStatus: 1,
          //                        mcCoordX: 67.5,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Salt Line #05 (EM)",
          //                        mcStatus: 1,
          //                        mcCoordX: 74.2,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Salt Line #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 65.9,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Salt Line #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 67.3,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Salt Line #3",
          //                        mcStatus: 1,
          //                        mcCoordX: 66.1,
          //                         mcCoordY: 83.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Shaver #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 72.4,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Shaver #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 73.8,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Shaver #3",
          //                        mcStatus: 1,
          //                        mcCoordX: 75.2,
          //                         mcCoordY: 85.3,
          //                         mcSize: 2
          //                     }
          //                 ]
          //             },
          //             {
          //                 "zoneName":"Plastic Factory",
          //                 "zoneCoordX":31.5104166666667,
          //                 "zoneCoordY":97.037037037037,
          //                 "zoneData":[
          //                     {
          //                         mcName: "Line#10 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 35.0,
          //                         mcCoordY: 86.5,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#11 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 34.9,
          //                         mcCoordY: 85.3,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#12 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 34.8,
          //                         mcCoordY: 84.0,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#13 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 34.7,
          //                         mcCoordY: 82.8,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#14 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 34.6,
          //                         mcCoordY: 81.7,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#15 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 34.5,
          //                         mcCoordY: 80.2,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#16 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 35.9,
          //                         mcCoordY: 89.7,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#17 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 36.0,
          //                         mcCoordY: 90.7,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#18 - Haitian 1K 380T",
          //                        mcStatus: 1,
          //                        mcCoordX: 35.8,
          //                         mcCoordY: 87.5,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#19 - Haitian 1K 380T",
          //                        mcStatus: 1,
          //                        mcCoordX: 35.8,
          //                         mcCoordY: 88.7,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#2 - Engel 80T",
          //                        mcStatus: 1,
          //                        mcCoordX: 0.0,
          //                         mcCoordY: 100.0,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#20 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 28.7,
          //                         mcCoordY: 92.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#21 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 29.5,
          //                         mcCoordY: 92.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#22 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.3,
          //                         mcCoordY: 92.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#23 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 31.0,
          //                         mcCoordY: 92.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#24 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 31.7,
          //                         mcCoordY: 92.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#25 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 32.5,
          //                         mcCoordY: 92.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#26 - Engel 1K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 29.2,
          //                         mcCoordY: 89.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#27 - Engel 1K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 29.1,
          //                         mcCoordY: 88.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#28 - Engel 1K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 29.0,
          //                         mcCoordY: 87.7,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#29 - Engel 2K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 28.9,
          //                         mcCoordY: 86.8,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#3 - Haitian 1K 380T #3",
          //                        mcStatus: 1,
          //                        mcCoordX: 0.0,
          //                         mcCoordY: 100.0,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#30 - Engel 2K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 28.8,
          //                         mcCoordY: 85.8,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#31 - Engel 2K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 28.7,
          //                         mcCoordY: 84.9,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#32 - Engel 2K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 28.6,
          //                         mcCoordY: 84.0,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#33 - Engel 2K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 28.5,
          //                         mcCoordY: 83.1,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#34 - Engel 2K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 28.5,
          //                         mcCoordY: 82.1,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#35 - Engel 2K 200T",
          //                        mcStatus: 1,
          //                        mcCoordX: 28.4,
          //                         mcCoordY: 80.8,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#36 - Engel 2K 200T",
          //                        mcStatus: 1,
          //                        mcCoordX: 28.3,
          //                         mcCoordY: 79.9,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#37 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 29.2,
          //                         mcCoordY: 82.1,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#38 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 29.1,
          //                         mcCoordY: 81.5,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#39 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 29.0,
          //                         mcCoordY: 80.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#4 - Haitian 1K 380T #4",
          //                        mcStatus: 1,
          //                        mcCoordX: 0.0,
          //                         mcCoordY: 100.0,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#40 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 29.0,
          //                         mcCoordY: 79.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#41 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.5,
          //                         mcCoordY: 79.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#42 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.5,
          //                         mcCoordY: 80.6,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#43 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.6,
          //                         mcCoordY: 81.5,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#44 - Engel 1K 50T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.7,
          //                         mcCoordY: 82.1,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#45 - Engel 1K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.0,
          //                         mcCoordY: 83.1,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#46 - Engel 1K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.1,
          //                         mcCoordY: 84.0,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#47 - Engel 1K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.2,
          //                         mcCoordY: 84.9,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#48 - Engel 2K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.3,
          //                         mcCoordY: 86.1,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#49 - Engel 2K 160T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.4,
          //                         mcCoordY: 87.1,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#5 - Haitian 2K 360T #5",
          //                        mcStatus: 1,
          //                        mcCoordX: 35.6,
          //                         mcCoordY: 85.0,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#50 - Haitian 1K 380T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.4,
          //                         mcCoordY: 88.1,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#51 - Haitian 1K 380T",
          //                        mcStatus: 1,
          //                        mcCoordX: 30.5,
          //                         mcCoordY: 89.4,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#52 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 29.2,
          //                         mcCoordY: 90.5,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#6 - Haitian 1K 380T",
          //                        mcStatus: 1,
          //                        mcCoordX: 35.7,
          //                         mcCoordY: 86.3,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#7 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 35.3,
          //                         mcCoordY: 90.1,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#8 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 35.2,
          //                         mcCoordY: 88.9,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Line#9 - Haitian 2K 360T",
          //                        mcStatus: 1,
          //                        mcCoordX: 35.1,
          //                         mcCoordY: 87.7,
          //                         mcSize: 1
          //                     },
          //                     {
          //                         mcName: "Spray Painting",
          //                        mcStatus: 1,
          //                        mcCoordX: 26.4,
          //                         mcCoordY: 90.9,
          //                         mcSize: 2
          //                     }
          //                 ]
          //             },
          //             {
          //                 "zoneName":"Sub Assy",
          //                 "zoneCoordX":61.8229166666667,
          //                 "zoneCoordY":97.037037037037,
          //                 "zoneData":[
          //                     {
          //                         mcName: "Blade Pack Line #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 66.0,
          //                         mcCoordY: 90.9,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "CoFo #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 64.6,
          //                         mcCoordY: 93.0,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "CoFo #3",
          //                        mcStatus: 1,
          //                        mcCoordX: 64.8,
          //                         mcCoordY: 90.7,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Cutter #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 46.7,
          //                         mcCoordY: 91.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Cutter #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 47.8,
          //                         mcCoordY: 91.1,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Cutter #3",
          //                        mcStatus: 2,
          //                        mcCoordX: 46.7,
          //                         mcCoordY: 90.0,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Cutter #4",
          //                        mcStatus: 1,
          //                        mcCoordX: 47.8,
          //                         mcCoordY: 90.0,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Cutter #5",
          //                        mcStatus: 1,
          //                        mcCoordX: 46.7,
          //                         mcCoordY: 89.2,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "DUM Assy #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 74.0,
          //                         mcCoordY: 90.7,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Motor Assy #1",
          //                        mcStatus: 1,
          //                        mcCoordX: 9.6,
          //                         mcCoordY: 86.3,
          //                         mcSize: 2
          //                     },
          //                     {
          //                         mcName: "Motor Assy #2",
          //                        mcStatus: 1,
          //                        mcCoordX: 50.8,
          //                         mcCoordY: 91.1,
          //                         mcSize: 2
          //                     }
          //                 ]
          //             },
          //             {
          //                 "zoneName":"Main Assy",
          //                 "zoneCoordX":27.96875,
          //                 "zoneCoordY":62.6851851851852,
          //                 "zoneData":[
          //                     {
          //                         mcName:"Arburg 2K 570A #1",
          //                        mcStatus:1,
          //                        mcCoordX:76.6,
          //                         mcCoordY:60.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#1",
          //                        mcStatus:"1",
          //                        mcCoordX:58.2,
          //                         mcCoordY:46.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#2",
          //                        mcStatus:1,
          //                        mcCoordX:58.2,
          //                         mcCoordY:47.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#3",
          //                        mcStatus:1,
          //                        mcCoordX:58.2,
          //                         mcCoordY:48.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#4",
          //                        mcStatus:1,
          //                        mcCoordX:58.1,
          //                         mcCoordY:49.8,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#5",
          //                        mcStatus:1,
          //                        mcCoordX:58.1,
          //                         mcCoordY:50.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#6",
          //                        mcStatus:1,
          //                        mcCoordX:58,
          //                         mcCoordY:51.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#7",
          //                        mcStatus:1,
          //                        mcCoordX:58,
          //                         mcCoordY:52.8,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#8",
          //                        mcStatus:1,
          //                        mcCoordX:58,
          //                         mcCoordY:53.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Arburg 50T LSR#9",
          //                        mcStatus:1,
          //                        mcCoordX:58,
          //                         mcCoordY:54.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Engel 120T #1",
          //                        mcStatus:1,
          //                        mcCoordX:79.4,
          //                         mcCoordY:57.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Engel 120T #2",
          //                        mcStatus:1,
          //                        mcCoordX:79.3,
          //                         mcCoordY:58.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Engel 120T #3",
          //                        mcStatus:1,
          //                        mcCoordX:79.2,
          //                         mcCoordY:59.4,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Final Assy #1",
          //                        mcStatus:1,
          //                        mcCoordX:52.7,
          //                         mcCoordY:44.8,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #10",
          //                        mcStatus:1,
          //                        mcCoordX:63.1,
          //                         mcCoordY:60.3,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #11",
          //                        mcStatus:1,
          //                        mcCoordX:82.4,
          //                         mcCoordY:45.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #12",
          //                        mcStatus:1,
          //                        mcCoordX:81.5,
          //                         mcCoordY:55.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #13",
          //                        mcStatus:1,
          //                        mcCoordX:79.5,
          //                         mcCoordY:54.9,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #14",
          //                        mcStatus:1,
          //                        mcCoordX:74,
          //                         mcCoordY:52.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #2",
          //                        mcStatus:1,
          //                        mcCoordX:52.6,
          //                         mcCoordY:54.3,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #3",
          //                        mcStatus:1,
          //                        mcCoordX:52.6,
          //                         mcCoordY:57.7,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #4",
          //                        mcStatus:1,
          //                        mcCoordX:67.8,
          //                         mcCoordY:45.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #5",
          //                        mcStatus:1,
          //                        mcCoordX:67.1,
          //                         mcCoordY:54.3,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #6",
          //                        mcStatus:1,
          //                        mcCoordX:66.9,
          //                         mcCoordY:59.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #7",
          //                        mcStatus:1,
          //                        mcCoordX:74.5,
          //                         mcCoordY:45.6,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #8",
          //                        mcStatus:1,
          //                        mcCoordX:73.7,
          //                         mcCoordY:54.7,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Final Assy #9",
          //                        mcStatus:1,
          //                        mcCoordX:73.2,
          //                         mcCoordY:60.3,
          //                         mcSize:2
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #1",
          //                        mcStatus:1,
          //                        mcCoordX:88.4,
          //                         mcCoordY:90,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #2",
          //                        mcStatus:1,
          //                        mcCoordX:88.7,
          //                         mcCoordY:89.2,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #3",
          //                        mcStatus:1,
          //                        mcCoordX:88.9,
          //                         mcCoordY:88.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #4",
          //                        mcStatus:1,
          //                        mcCoordX:89.1,
          //                         mcCoordY:87.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #5",
          //                        mcStatus:1,
          //                        mcCoordX:89.2,
          //                         mcCoordY:86.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #6",
          //                        mcStatus:1,
          //                        mcCoordX:89.3,
          //                         mcCoordY:85.2,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #7",
          //                        mcStatus:1,
          //                        mcCoordX:89.5,
          //                         mcCoordY:84.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 250T #8",
          //                        mcStatus:1,
          //                        mcCoordX:89.6,
          //                         mcCoordY:83.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #10",
          //                        mcStatus:1,
          //                        mcCoordX:87.6,
          //                         mcCoordY:90.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #11",
          //                        mcStatus:1,
          //                        mcCoordX:87.8,
          //                         mcCoordY:89,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #12",
          //                        mcStatus:1,
          //                        mcCoordX:87.9,
          //                         mcCoordY:87.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #13",
          //                        mcStatus:1,
          //                        mcCoordX:88,
          //                         mcCoordY:86.8,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #14",
          //                        mcStatus:1,
          //                        mcCoordX:88.4,
          //                         mcCoordY:85.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #15",
          //                        mcStatus:1,
          //                        mcCoordX:88.5,
          //                         mcCoordY:84.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #16",
          //                        mcStatus:1,
          //                        mcCoordX:88.7,
          //                         mcCoordY:83.4,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #17",
          //                        mcStatus:1,
          //                        mcCoordX:88.9,
          //                         mcCoordY:82.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #18",
          //                        mcStatus:1,
          //                        mcCoordX:89.1,
          //                         mcCoordY:81.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #19",
          //                        mcStatus:1,
          //                        mcCoordX:77.2,
          //                         mcCoordY:52.2,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #20",
          //                        mcStatus:1,
          //                        mcCoordX:77.2,
          //                         mcCoordY:53.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #21",
          //                        mcStatus:1,
          //                        mcCoordX:80.9,
          //                         mcCoordY:46.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian 1k 380T #9",
          //                        mcStatus:1,
          //                        mcCoordX:87.4,
          //                         mcCoordY:91.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #1",
          //                        mcStatus:1,
          //                        mcCoordX:70.9,
          //                         mcCoordY:46.8,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #2",
          //                        mcStatus:1,
          //                        mcCoordX:70.8,
          //                         mcCoordY:48.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #3",
          //                        mcStatus:1,
          //                        mcCoordX:70.7,
          //                         mcCoordY:50.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #4",
          //                        mcStatus:4,
          //                        mcCoordX:70.6,
          //                         mcCoordY:52.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #5",
          //                        mcStatus:1,
          //                        mcCoordX:70.5,
          //                         mcCoordY:53.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #6",
          //                        mcStatus:1,
          //                        mcCoordX:70.3,
          //                         mcCoordY:55.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 360T #7",
          //                        mcStatus:1,
          //                        mcCoordX:70.2,
          //                         mcCoordY:57.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 530T #10",
          //                        mcStatus:1,
          //                        mcCoordX:77.8,
          //                         mcCoordY:47,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 530T #11",
          //                        mcStatus:1,
          //                        mcCoordX:77.7,
          //                         mcCoordY:48.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k 530T #12",
          //                        mcStatus:1,
          //                        mcCoordX:77.4,
          //                         mcCoordY:50.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k LSR 360T #13",
          //                        mcStatus:1,
          //                        mcCoordX:76.8,
          //                         mcCoordY:58,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k LSR 360T #8",
          //                        mcStatus:1,
          //                        mcCoordX:70.1,
          //                         mcCoordY:59,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Haitian Machine 2k LSR 360T #9",
          //                        mcStatus:1,
          //                        mcCoordX:70,
          //                         mcCoordY:60.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #01",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:46,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #02",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:47.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #03",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:49.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #04",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:50.4,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #05",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:51.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #06",
          //                        mcStatus:1,
          //                        mcCoordX:55.8,
          //                         mcCoordY:53.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #07",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:54.4,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #08",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:55.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #09",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:56.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #10",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:58.2,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #11",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:59.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #12",
          //                        mcStatus:1,
          //                        mcCoordX:55.7,
          //                         mcCoordY:60.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"LSR Engel #13",
          //                        mcStatus:1,
          //                        mcCoordX:76.9,
          //                         mcCoordY:56.7,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #1",
          //                        mcStatus:1,
          //                        mcCoordX:50.3,
          //                         mcCoordY:46,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #10",
          //                        mcStatus:1,
          //                        mcCoordX:63.5,
          //                         mcCoordY:57.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #11",
          //                        mcStatus:1,
          //                        mcCoordX:84.3,
          //                         mcCoordY:46.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #12",
          //                        mcStatus:1,
          //                        mcCoordX:83.4,
          //                         mcCoordY:54.5,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #2",
          //                        mcStatus:1,
          //                        mcCoordX:50.3,
          //                         mcCoordY:52.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #3",
          //                        mcStatus:1,
          //                        mcCoordX:50.3,
          //                         mcCoordY:59.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #4",
          //                        mcStatus:1,
          //                        mcCoordX:65.6,
          //                         mcCoordY:46.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #5",
          //                        mcStatus:1,
          //                        mcCoordX:65.2,
          //                         mcCoordY:53.1,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #6",
          //                        mcStatus:1,
          //                        mcCoordX:64.9,
          //                         mcCoordY:58.3,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #7",
          //                        mcStatus:1,
          //                        mcCoordX:72.5,
          //                         mcCoordY:46.9,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #8",
          //                        mcStatus:1,
          //                        mcCoordX:71.9,
          //                         mcCoordY:53.6,
          //                         mcSize:1
          //                     },
          //                     {
          //                         mcName:"Tampon #9",
          //                        mcStatus:'4',
          //                         mcCoordX:71.4,
          //                         mcCoordY:59.6,
          //                         mcSize:1
          //                     }
          //                 ]
          //             }
          //         ]
          //     }
          // ]
      };

  return response;

  // return new Promise((resolve, reject) => {
  //   setTimeout(() => {
  //     resolve({ data: response.data });
  //   }, 100);
  // });
};

