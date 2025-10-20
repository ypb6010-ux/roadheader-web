#include <drogon/drogon.h>
#include <drogon/WebSocketController.h>

#include <json/json.h>
#include <thread>
#include <chrono>

using namespace drogon;


int main() {
    app().addListener("0.0.0.0", 8080);
	app().setThreadNum(8);
	app().enableSession();
    app().run();
    return 0;
}
