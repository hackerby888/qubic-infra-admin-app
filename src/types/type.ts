export interface LiteNodeTickInfo {
    server: string;
    alias?: string;
    ipInfo: IpInfo;
    operator: string;
    tick: number;
    epoch: number;
    alignedVotes: number;
    misalignedVotes: number;
    initialTick: number;
    lastUpdated: number;
    mainAuxStatus: number;
    lastTickChanged: number;
    isPrivate: boolean;
    groupId: string;
    isSavingSnapshot: boolean;
    instructionSet?: string;
}

export interface BobNodeTickInfo {
    server: string;
    bobVersion: string;
    alias?: string;
    ipInfo: IpInfo;
    operator: string;
    currentProcessingEpoch: number;
    currentFetchingTick: number;
    currentFetchingLogTick: number;
    currentVerifyLoggingTick: number;
    currentIndexingTick: number;
    initialTick: number;
    lastUpdated: number;
    lastTickChanged: number;
    isPrivate: boolean;
}

export interface GithubAsset {
    name: string;
    browser_download_url: string;
    size: number;
    content_type: string;
}

export interface GithubTag {
    name: string;
    zipball_url: string;
    tarball_url: string;
    commit: {
        sha: string;
        url: string;
    };
    node_id: string;
    assets?: GithubAsset[];
}

export interface User {
    username: string;
    passwordHash: string;
    role: "admin" | "operator";
    insertedAt: number;
    currentsshPrivateKey?: string;
}

export type ServiceType = "liteNode" | "bobNode" | "null";
export type NodeStatus =
    | "setting_up"
    | "active"
    | "error"
    | "stopped"
    | "restarting";

export interface IpInfo {
    country: string;
    region: string;
    city: string;
    isp: string;
}

export interface LiteNodeCustomParameter {
    customParameter: string;
}

export interface AllLiteNodesCustomParameter {
    // Shared value when every lite node has the same custom parameter,
    // otherwise "" (see `uniform`).
    value: string;
    uniform: boolean;
    total: number;
}

export interface Server {
    server: string;
    ipInfo?: IpInfo;
    alias?: string;
    note?: string;
    skipBulkSelect?: boolean;
    operator: string;
    username: string;
    password: string;
    services: ServiceType[];
    cpu?: string;
    os?: string;
    ram?: string;
    status: NodeStatus;
    setupLogs?: {
        stdout: string;
        stderr: string;
    };
    deployStatus?: {
        liteNode?: NodeStatus;
        bobNode?: NodeStatus;
    };
    deployLogs?: {
        liteNode?: {
            stdout: string;
            stderr: string;
        };
        bobNode?: {
            stdout: string;
            stderr: string;
        };
    };
    sshPrivateKey: string;
}

export interface CommandLog {
    operator: string;
    server?: string;
    command: string;
    stdout: string;
    stderr: string;
    timestamp: number;
    status: "pending" | "completed" | "failed";
    uuid: string;
    duration: number;
    servers: string[];
    errorServers?: string[];
    errorMessage?: string;
}

export interface ShortcutCommand {
    operator: string;
    name: string;
    command: string;
}

export interface ServersStatus {
    statuses: {
        liteNodes: LiteNodeTickInfo[];
        bobNodes: BobNodeTickInfo[];
    };
}

export interface CronJob {
    operator: string;
    cronId: string;
    name: string;
    schedule: string;
    command: string;
    type: "system" | "custom";
    lastRun: number | null;
    status: "success" | "failed" | "running" | "idle";
    isEnabled: boolean;
}

export interface LogEvent {
    scIndex: number;
    message: {
        epoch: number;
        body: object;
        tick: number;
        logId: number;
        logDigest: string;
        bodySize: number;
        timestamp: string;
        txHash: string;
        logTypename: string;
        ok: boolean;
        type: number;
    };
    type: string;
    isCatchUp?: boolean;
    logType: number;
}

export interface TickEvent {
    tick: number;
    logs: LogEvent[];
}

export interface CrashReport {
    ip: string;
    type: string;
    logs: string;
    timestamp: number;
}

export type SystemEventType =
    | "node_down"
    | "node_recovered"
    | "node_lagging"
    | "node_lag_recovered"
    | "main_node_lagging"
    | "main_node_recovered"
    | "main_node_failover"
    | "db_down"
    | "db_recovered"
    | "backend_started"
    | "backend_stopped";

export interface SystemEvent {
    _id: string;
    type: SystemEventType;
    severity: "error" | "warn" | "info";
    server: string | null;
    service: string | null;
    message: string;
    details?: Record<string, unknown>;
    timestamp: number;
}

export interface BlacklistedPeer {
    ip: string;
    note?: string;
    operator: string;
    createdAt: number;
}
