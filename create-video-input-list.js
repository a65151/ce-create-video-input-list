import xapi from 'xapi';


// create video input name list
const video_inputs = []; // make empty list
const getConfigValue = async function (index) {
  try {
    const getName = await xapi.Config.Video.Input.Connector[index].Name.get()
    console.log('HDMI IN',index,' Name:', getName);
    video_inputs[index] = getName;
  } catch (e) {
    console.error(e);
  };
};

async function init() {
  await getConfigValue(1);
  await getConfigValue(2);
  await getConfigValue(3);
  await getConfigValue(4);
  await getConfigValue(5);
  await getConfigValue(6);
  console.log(video_inputs)
}

init();
