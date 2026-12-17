import java.net.ServerSocket;
import java.net.*;
import java.io.*;
public class BasicServer {
    public static void main(String[] args) throws IOException{
        ServerSocket ss = new ServerSocket(6666);
        Socket s = ss.accept();
        System.out.println("Client1 is Connected");
    }
}
