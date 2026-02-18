export const SITES = [
    {
        "site": "Community 1",
        "gatewayCount": {
            "total": 1,
            "live": 1
        },
        "labelPosition": "above-center",
        "alertCount": {
            "active": 1,
            "total": 1,
            "resolved": 0,
            "critical": 0
        },
        "meterCount": {
            "total": 865,
            "live": 791
        },
        "location": {
            "latitude": "24.6545881277567525",
            "longitude": "46.7479633290389"
        },
        "combinedCount": {
            "total": 866,
            "live": 792
        },
        "radius": 28.579310344827586
    },
    {
        "site": "Community 2",
        "gatewayCount": {
            "total": 58,
            "live": 35
        },
        "labelPosition": "above-center",
        "alertCount": {
            "active": 6673,
            "total": 6673,
            "resolved": 0,
            "critical": 18
        },
        "meterCount": {
            "total": 7193,
            "live": 6250
        },
        "location": {
            "latitude": "24.756248496634058",
            "longitude": "46.66765493513918"
        },
        "combinedCount": {
            "total": 7251,
            "live": 6285
        },
        "radius": 55
    },
    {
        "site": "Palace Area 2",
        "gatewayCount": {
            "total": 0,
            "live": 0
        },
        "labelPosition": "center-right",
        "alertCount": {
            "active": 0,
            "total": 0,
            "resolved": 0,
            "critical": 0
        },
        "meterCount": {
            "total": 1,
            "live": 1
        },
        "location": {
            "latitude": "24.5670",
            "longitude": "46.6675"
        },
        "combinedCount": {
            "total": 1,
            "live": 1
        },
        "radius": 25
    },
    {
        "site": "Palace Area 1",
        "gatewayCount": {
            "total": 0,
            "live": 0
        },
        "labelPosition": "center-left",
        "alertCount": {
            "active": 0,
            "total": 0,
            "resolved": 0,
            "critical": 0
        },
        "meterCount": {
            "total": 1,
            "live": 1
        },
        "location": {
            "latitude": "24.5630",
            "longitude": "46.6675"
        },
        "combinedCount": {
            "total": 1,
            "live": 1
        },
        "radius": 25
    }
]

export const HEATMAP_CONSUMPTION = 'Consumption' as const;
export const HEATMAP_ALERT_COUNT = 'Alert Count' as const;
export const HEATMAP_DATA_AVAILABILITY_SCORE = 'Data Availability score' as const;
export const HEATMAP_ACTIVE_LEAKAGE = 'Active Leakage' as const;
export const HEATMAP_PRESSURE = 'Pressure' as const;
export const HEATMAP_ASSET_HEALTH = 'Asset Health';
export const HEATMAP_ACTIVE_THEFT = 'Active Theft';
export const HEATMAP_ICON_DISABLE = 'disable';
export const HEATMAP_ICON_ENABLE = 'enable';
export const WATER_FLOW = 'Water Flow';
