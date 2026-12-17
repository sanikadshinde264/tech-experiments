<html>	
<head>
<title>MyFirstJSp1</title>
</head>
<body>
<%!
public int add(int x,int y)
{
	return x+y;
}
%>
<%
int a=10;
int b=20;
int c=add(a,b);
%>
<%="sum is"+c %>
<%="Hello and Welcome to JSP"%>
</body>
</html>