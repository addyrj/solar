export const medianChartOption = {
    series: [67],
    options: {
        chart: {
            height: 350,
            type: "radialBar",
            offsetY: -10,
        },
        plotOptions: {
            radialBar: {
                startAngle: -135,
                endAngle: 135,
                dataLabels: {
                    name: {
                        fontSize: "16px",
                        color: undefined,
                        offsetY: 120,
                    },
                    value: {
                        offsetY: 76,
                        fontSize: "22px",
                        color: undefined,
                        formatter: function (val) {
                            return val + "%";
                        },
                    },
                },
            },
        },
        fill: {
            type: "gradient",
            gradient: {
                shade: "dark",
                shadeIntensity: 0.15,
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 1,
                stops: [0, 50, 65, 91],
            },
        },
        stroke: {
            dashArray: 4,
        },
        labels: ["Median Ratio"],
    },
};

export const chartOptionList = [
    {
        id: 1,
        path: "src/images/charts/chart1.png",
        title: "Canvas Chart",
    },
    {
        id: 2,
        path: "src/images/charts/chart2.png",
        title: "Gradient Circle Chart",
    },
    {
        id: 3,
        path: "src/images/charts/chart3.png",
        title: "Strocked Chart",
    },
    {
        id: 4,
        path: "src/images/charts/chart4.png",
        title: "Semi Circle Chart",
    },
    {
        id: 5,
        path: "src/images/charts/chart5.png",
        title: "Semi Circle Chart",
    },
    {
        id: 6,
        path: "src/images/charts/chart6.png",
        title: "Radia Chart",
    },
    {
        id: 7,
        path: "src/images/charts/chart7.png",
        title: "Pie Chart",
    },
    {
        id: 8,
        path: "src/images/charts/chart8.png",
        title: "Filled Cicle Chart",
    },
];

export const canvasChatOption = (data, chartData) => {
    let option;
    option = {
        series: [
            {
                type: "gauge",
                axisLine: {
                    lineStyle: {
                        width: 10,
                        color: [
                            [0.3, "#ff9920"],
                            [0.7, "#51ce8a"],
                            [1, "#fc696a"],
                        ],
                    },
                },
                pointer: {
                    itemStyle: {
                        color: "auto",
                    },
                },

                splitLine: {
                    distance: -75,
                    length: 20,
                    lineStyle: {
                        color: "#fff",
                        width: 0,
                    },
                },
                axisLabel: {
                    color: "inherit",
                    distance: 40,
                    fontSize: 10,
                },
                detail: {
                    valueAnimation: true,
                    formatter: `{value} ${chartData.id === 1
                        ? 'V'
                        : chartData.id === 2
                            ? 'A'
                            : chartData.id === 3
                                ? 'W'
                                : chartData.id === 4
                                    ? 'C'
                                    : chartData.id === 5
                                        ? 'V'
                                        : chartData.id === 6
                                            ? 'A'
                                            : chartData.id === 7
                                                ? 'V'
                                                : chartData.id === 8
                                                    ? 'A'
                                                    : ""}`,
                    fontSize: 10,
                    color: "inherit",
                    offsetCenter: [0, "75%"],
                },
                data: [
                    {
                        value:
                            chartData.id === 1
                                ? data[0]?.PvVolt / 100
                                : chartData.id === 2
                                    ? data[0]?.PvCur / 100
                                    : chartData.id === 3
                                        ? data[0]?.PVKWh / 100
                                        : chartData.id === 4
                                            ? data[0]?.Temperature / 100
                                            : chartData.id === 5
                                                ? data[0]?.BatVoltage / 100
                                                : chartData.id === 6
                                                    ? data[0]?.BatCurrent / 100
                                                    : chartData.id === 7
                                                        ? data[0]?.LoadVoltage / 100
                                                        : chartData.id === 8
                                                            ? data[0]?.LoadCurrent / 100
                                                            : "",
                        fontSize: 2,
                    },
                ],
            },
        ],
    };
    return option;
};

export const chrtListOpt2 = [
    {
        id: 1,
        path: "src/images/charts/chart1.png",
        title: "Canvas Chart",
    },
    {
        id: 2,
        path: "src/images/charts/chart1.png",
        title: "Canvas Chart",
    },
    {
        id: 3,
        path: "src/images/charts/chart1.png",
        title: "Canvas Chart",
    },
    {
        id: 4,
        path: "src/images/charts/chart1.png",
        title: "Canvas Chart",
    },
    {
        id: 5,
        path: "src/images/charts/chart1.png",
        title: "Canvas Chart",
    },
    {
        id: 6,
        path: "src/images/charts/chart1.png",
        title: "Canvas Chart",
    },
    {
        id: 7,
        path: "src/images/charts/chart1.png",
        title: "Canvas Chart",
    },
    {
        id: 8,
        path: "src/images/charts/chart1.png",
        title: "Canvas Chart",
    },
];

export const sourcerChartOption = (filterData, selectDate, seriesState) => {
    let graphData = [];
    let startTime = "";
    let endTime = "";

    if (filterData.length !== 0) {
        if (seriesState) {
            const { pvVoltage, pvCurrent, bVoltage, bCurrent, lVoltage, lCurrent, temp } = seriesState;
            if (pvVoltage === true) {
                graphData = filterData.map((item) => {
                    return [new Date(item.Time).getTime(), item.PvVolt / 100]
                });
            } else if (pvCurrent === true) {
                graphData = filterData.map((item) => {
                    return [new Date(item.Time).getTime(), item.PvCur / 100]
                });
            } else if (bVoltage === true) {
                graphData = filterData.map((item) => {
                    return [new Date(item.Time).getTime(), item.BatVoltage / 100]
                });
            } else if (bCurrent === true) {
                graphData = filterData.map((item) => {
                    return [new Date(item.Time).getTime(), item.BatCurrent / 100]
                });
            } else if (lVoltage === true) {
                graphData = filterData.map((item) => {
                    return [new Date(item.Time).getTime(), item.LoadVoltage / 100]
                });
            } else if (lCurrent === true) {
                graphData = filterData.map((item) => {
                    return [new Date(item.Time).getTime(), item.LoadCurrent / 100]
                });
            } else if (temp === true) {
                graphData = filterData.map((item) => {
                    return [new Date(item.Time).getTime(), item.Temperature / 100]
                });
            } else {
                graphData = filterData.map((item) => {
                    return [new Date(item.Time).getTime(), item.PvVolt / 100]
                });
            }
        } else {
            graphData = filterData.map((item) => {
                return [new Date(item.Time).getTime(), item.PvVolt / 100]
            });
        }

        if (selectDate) {
            const { today, yesterday, last2Day, last7Day, initDate, endDay } = selectDate;
            if (today !== "") {
                startTime = new Date().getTime();
                endTime = new Date().getTime();

            } else if (yesterday !== "") {
                let date = new Date();
                date.setDate(date.getDate() - 1);
                startTime = new Date(date).getTime();
                endTime = new Date().getTime();

            } else if (last2Day !== "") {
                let date = new Date();
                date.setDate(date.getDate() - 2);
                startTime = new Date(date).getTime();
                endTime = new Date().getTime();

            } else if (last7Day !== "") {
                let date = new Date();
                date.setDate(date.getDate() - 7);
                startTime = new Date(date).getTime();
                endTime = new Date().getTime();

            } else if (initDate !== "") {
                startTime = new Date(initDate).getTime();
                endTime = new Date(endDay).getTime();
            } else {
                startTime = new Date().getTime();
                endTime = new Date().getTime();
            }
        } else {
            startTime = new Date().getTime();
            endTime = new Date().getTime();
        }

    } else {
        graphData = [];
    }
    let barChartOption = {
        series: [{
            data: graphData
        }],
        options: {
            chart: {
                id: 'area-datetime',
                type: 'area',
                height: 350,
                zoom: {
                    autoScaleYaxis: true
                }
            },
            annotations: {
                yaxis: [{
                    y: 30,
                    borderColor: '#999',
                    label: {
                        show: true,
                        text: 'Support',
                        style: {
                            color: "#fff",
                            background: '#00E396'
                        }
                    }
                }],
                xaxis: [{
                    x: endTime,
                    borderColor: '#999',
                    yAxisIndex: 0,
                    label: {
                        show: true,
                        text: 'Rally',
                        style: {
                            color: "#fff",
                            background: '#775DD0'
                        }
                    }
                }]
            },
            dataLabels: {
                enabled: false
            },
            markers: {
                size: 0,
                style: 'hollow',
            },
            xaxis: {
                type: 'datetime',
                min: startTime,
                tickAmount: 6,
            },
            tooltip: {
                x: {
                    format: 'dd MMM yyyy'
                }
            },
            fill: {
                type: 'gradient',
                gradient: {
                    shadeIntensity: 1,
                    opacityFrom: 0.7,
                    opacityTo: 0.9,
                    stops: [0, 100]
                }
            },
        },
        selection: 'one_year',
    }
    return barChartOption;
}
