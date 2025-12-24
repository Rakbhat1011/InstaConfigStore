const { Kafka } = require("kafkajs");
require("dotenv").config();

let producer;
let consumer;

const kafka = new Kafka({
  clientId: "config-service",
  brokers: [process.env.KAFKA_BROKER],
});

const initKafka = async () => {
  producer = kafka.producer();
  consumer = kafka.consumer({ groupId: "config-group" });

  await producer.connect();
  await consumer.connect();

  console.log("✅ Connected to Kafka");
};

const getKafka = () => {
  if (!producer || !consumer) {
    throw new Error("Kafka client not initialized. Call initKafka() first.");
  }

  return { producer, consumer };
};

module.exports = { initKafka, getKafka };
