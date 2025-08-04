import orm from "../utils/orm";

type Instance = Awaited<ReturnType<typeof orm.instances.findFirst>>;

export default Instance;