const ZKLib = require('node-zklib');
const Attendance = require('../models/Attendance'); 
const User = require('../models/User');

const syncBiometric = async () => {
  // Machine ki IP (Machine setting -> Network mein check karo)
  const device = new ZKLib('192.168.1.201', 4370, 10000, 4000);

  try {
    await device.createSocket();
    const logs = await device.getAttendances();
    console.log(`✅ Logs Fetched: ${logs.data.length}`);

    for (let log of logs.data) {
      const { deviceUserId, recordTime } = log;
      const dateStr = new Date(recordTime).toISOString().split('T')[0];

      // 1. User dhoondo biometricId se
      const user = await User.findOne({ biometricId: deviceUserId });
      if (!user) continue;

      // 2. Attendance mark karo (Naya hai toh Check-in, purana hai toh Check-out update)
      let record = await Attendance.findOne({ userId: user._id, date: dateStr });

      if (!record) {
        await Attendance.create({
          userId: user._id,
          punchIn: recordTime,
          date: dateStr,
          source: 'Biometric'
        });
      } else {
        record.punchOut = recordTime;
        await record.save();
      }
    }
    await device.disconnect();
  } catch (e) {
    console.error("❌ Machine Connection Failed:", e.message);
  }
};

module.exports = syncBiometric;