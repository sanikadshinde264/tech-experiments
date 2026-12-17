import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.ServerSocket;
import java.io.*;
import java.net.*;
public class MessageServer {
    public static void main(String[] args) throws IOException {
        ServerSocket ss = new ServerSocket(4999);
        Socket s = ss.accept();
        System.out.println("The Client is Connected");

        InputStreamReader ips = new InputStreamReader(s.getInputStream());
        BufferedReader bf = new BufferedReader(ips);

        String strs = bf.readLine();
        System.out.println("Client Says : "+strs);
    }
}
