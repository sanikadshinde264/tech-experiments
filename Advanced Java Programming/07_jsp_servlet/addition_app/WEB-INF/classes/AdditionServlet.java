import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class AdditionServlet extends HttpServlet
{
    public void doPost(HttpServletRequest req,HttpServletResponse res)
    throws ServletException,IOException
    {
        res.setContentType("text/html");
        PrintWriter pw=res.getWriter();

        int a=Integer.parseInt(req.getParameter("Number1"));
        int b=Integer.parseInt(req.getParameter("Number2"));

        int c=a+b;
        pw.println("<h4>The addition is:="+c+"</h4>");
        pw.close();
    }
}
